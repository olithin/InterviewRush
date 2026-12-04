using System.Security.Cryptography;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QAQuest.Api.Data;
using QAQuest.Api.Dtos;
using QAQuest.Api.Models;
using QAQuest.Api.Services;

namespace QAQuest.Api.Controllers;

/// <summary>
/// Share a snapshot of interview questions and merge into the catalog with smart title matching.
/// Similar titles (different wording / EN vs RU) collapse onto an existing row instead of duplicating.
/// </summary>
[ApiController]
[Route("api/question-packs")]
public class QuestionPackController(AppDbContext db) : ControllerBase
{
    private const string ListJoinSep = "||";
    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    private string? CurrentUserId
    {
        get
        {
            if (!Request.Headers.TryGetValue("X-User-Id", out var v))
            {
                return null;
            }

            var id = v.ToString().Trim().ToLowerInvariant();
            return string.IsNullOrEmpty(id) ? null : id;
        }
    }

    /// <summary>Create a shareable pack from ids or tag (or all active questions).</summary>
    [HttpPost]
    public async Task<ActionResult<ApiResponse<object>>> Create([FromBody] CreateQuestionPackRequest? body)
    {
        var userId = CurrentUserId;
        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        IQueryable<InterviewQuestion> query = db.InterviewQuestions.AsNoTracking().Where(q => q.IsActive);
        if (body?.QuestionIds is { Count: > 0 })
        {
            var ids = body.QuestionIds.Distinct().ToArray();
            query = query.Where(q => ids.Contains(q.Id));
        }
        else if (!string.IsNullOrWhiteSpace(body?.Tag))
        {
            var needle = body!.Tag!.Trim();
            var a = ListJoinSep + needle + ListJoinSep;
            var b = ListJoinSep + needle;
            var c = needle + ListJoinSep;
            query = query.Where(x =>
                x.Tags == needle
                || x.Tags.StartsWith(c)
                || x.Tags.EndsWith(b)
                || x.Tags.Contains(a));
        }

        var rows = await query.OrderBy(q => q.SortOrder).ThenBy(q => q.Id).Take(2000).ToListAsync();
        if (rows.Count == 0)
        {
            return BadRequest(ApiResponse<object>.Fail("No questions to share."));
        }

        var items = rows.Select(MapPackItem).ToList();
        var token = GenerateToken();
        db.SharedQuestionPacks.Add(new SharedQuestionPack
        {
            Token = token,
            OwnerUserId = userId,
            PayloadJson = JsonSerializer.Serialize(items, JsonOpts),
            CreatedAtUtc = DateTime.UtcNow
        });
        await db.SaveChangesAsync();

        return Ok(ApiResponse<object>.Ok(new
        {
            token,
            count = items.Count,
            ownerUserId = userId
        }, "Pack created."));
    }

    [HttpGet("{token}")]
    public async Task<ActionResult<ApiResponse<object>>> Get(string token)
    {
        var pack = await LoadPackAsync(token);
        if (pack is null)
        {
            return NotFound(ApiResponse<object>.Fail("Pack not found."));
        }

        var items = Deserialize(pack.PayloadJson);
        return Ok(ApiResponse<object>.Ok(new
        {
            token = pack.Token,
            ownerUserId = pack.OwnerUserId,
            createdAtUtc = pack.CreatedAtUtc,
            count = items.Count,
            items
        }));
    }

    /// <summary>
    /// Preview merge: for each pack item, find best catalog match (exactish / similar / new).
    /// </summary>
    [HttpGet("{token}/merge-preview")]
    public async Task<ActionResult<ApiResponse<object>>> MergePreview(string token)
    {
        var pack = await LoadPackAsync(token);
        if (pack is null)
        {
            return NotFound(ApiResponse<object>.Fail("Pack not found."));
        }

        var items = Deserialize(pack.PayloadJson);
        var catalog = await db.InterviewQuestions.AsNoTracking()
            .Where(q => q.IsActive)
            .Select(q => new { q.Id, q.Title, q.TitleRussian, q.Category, q.Tags })
            .ToListAsync();

        var preview = items.Select((item, index) =>
        {
            var bestId = 0;
            var bestTitle = string.Empty;
            var bestScore = 0.0;
            foreach (var c in catalog)
            {
                var score = QuestionTitleMatcher.Score(item.Title, item.TitleRussian, c.Title, c.TitleRussian);
                // Prefer same source id when present.
                if (item.SourceId is int sid && sid == c.Id)
                {
                    score = Math.Max(score, 1.0);
                }

                if (score > bestScore)
                {
                    bestScore = score;
                    bestId = c.Id;
                    bestTitle = c.Title;
                }
            }

            var kind = QuestionTitleMatcher.MatchKind(bestScore);
            var suggested = kind switch
            {
                "exactish" => "link",
                "similar" => "link",
                _ => "create"
            };

            return new
            {
                index,
                source = new
                {
                    sourceId = item.SourceId,
                    title = item.Title,
                    titleRussian = item.TitleRussian,
                    category = item.Category,
                    tags = item.Tags
                },
                match = kind == "new"
                    ? null
                    : new
                    {
                        targetId = bestId,
                        title = bestTitle,
                        score = Math.Round(bestScore, 3)
                    },
                kind,
                suggestedAction = suggested
            };
        }).ToList();

        return Ok(ApiResponse<object>.Ok(new
        {
            token = pack.Token,
            ownerUserId = pack.OwnerUserId,
            thresholds = new
            {
                autoLink = QuestionTitleMatcher.AutoLinkThreshold,
                suggest = QuestionTitleMatcher.SuggestThreshold
            },
            summary = new
            {
                total = preview.Count,
                exactish = preview.Count(p => (string)p.kind == "exactish"),
                similar = preview.Count(p => (string)p.kind == "similar"),
                @new = preview.Count(p => (string)p.kind == "new")
            },
            items = preview
        }));
    }

    /// <summary>
    /// Apply merge decisions. Default: link exactish+similar, create the rest.
    /// Linking never deletes catalog rows; creating only inserts missing topics.
    /// </summary>
    [HttpPost("merge-apply")]
    public async Task<ActionResult<ApiResponse<object>>> MergeApply([FromBody] MergeApplyRequest body)
    {
        var userId = CurrentUserId;
        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        if (body is null || string.IsNullOrWhiteSpace(body.Token))
        {
            return BadRequest(ApiResponse<object>.Fail("Token is required."));
        }

        var pack = await LoadPackAsync(body.Token);
        if (pack is null)
        {
            return NotFound(ApiResponse<object>.Fail("Pack not found."));
        }

        var items = Deserialize(pack.PayloadJson);
        var decisions = body.Decisions ?? new List<MergePreviewDecision>();
        var byIndex = decisions.ToDictionary(d => d.Index, d => d);

        // Auto-build defaults from preview logic when decisions omitted.
        var catalog = await db.InterviewQuestions
            .Where(q => q.IsActive)
            .ToListAsync();

        var linked = 0;
        var created = 0;
        var skipped = 0;
        var createdIds = new List<int>();

        for (var i = 0; i < items.Count; i++)
        {
            var item = items[i];
            string action;
            int? targetId = null;

            if (byIndex.TryGetValue(i, out var d))
            {
                action = (d.Action ?? "create").Trim().ToLowerInvariant();
                targetId = d.TargetId;
            }
            else
            {
                var (bestId, score) = FindBest(catalog, item);
                var kind = QuestionTitleMatcher.MatchKind(score);
                if (kind is "exactish" or "similar")
                {
                    action = "link";
                    targetId = bestId;
                }
                else
                {
                    action = "create";
                }
            }

            if (action == "skip")
            {
                skipped++;
                continue;
            }

            if (action == "link")
            {
                if (targetId is null || targetId <= 0 || catalog.All(c => c.Id != targetId))
                {
                    // Fall back to create if target vanished.
                    action = "create";
                }
                else
                {
                    linked++;
                    continue;
                }
            }

            if (action == "create")
            {
                // Guard against racing exact title dupes.
                var title = (item.Title ?? string.Empty).Trim();
                if (title.Length == 0)
                {
                    skipped++;
                    continue;
                }

                if (catalog.Any(c =>
                        string.Equals(c.Title, title, StringComparison.OrdinalIgnoreCase)
                        || QuestionTitleMatcher.Score(item.Title, item.TitleRussian, c.Title, c.TitleRussian)
                           >= QuestionTitleMatcher.AutoLinkThreshold))
                {
                    linked++;
                    continue;
                }

                var now = DateTime.UtcNow;
                var row = new InterviewQuestion
                {
                    Title = title,
                    QuestionText = string.IsNullOrWhiteSpace(item.QuestionText) ? title : item.QuestionText.Trim(),
                    Category = string.IsNullOrWhiteSpace(item.Category) ? "General" : item.Category.Trim(),
                    Difficulty = NormalizeDifficulty(item.Difficulty),
                    Tags = JoinList(item.Tags),
                    AnswerEnglish = item.AnswerEnglish?.Trim() ?? string.Empty,
                    AnswerRussian = item.AnswerRussian?.Trim() ?? string.Empty,
                    MemoryCue = item.MemoryCue?.Trim() ?? string.Empty,
                    CommonTrap = item.CommonTrap?.Trim() ?? string.Empty,
                    FollowUpQuestions = JoinList(item.FollowUpQuestions),
                    TitleRussian = item.TitleRussian?.Trim() ?? string.Empty,
                    MemoryCueRussian = item.MemoryCueRussian?.Trim() ?? string.Empty,
                    CommonTrapRussian = item.CommonTrapRussian?.Trim() ?? string.Empty,
                    FollowUpQuestionsRussian = JoinList(item.FollowUpQuestionsRussian),
                    Notes = item.Notes?.Trim() ?? string.Empty,
                    SortOrder = item.SortOrder,
                    IsPublished = true,
                    IsActive = true,
                    CreatedAtUtc = now,
                    UpdatedAtUtc = now
                };
                db.InterviewQuestions.Add(row);
                await db.SaveChangesAsync();
                catalog.Add(row);
                createdIds.Add(row.Id);
                created++;
            }
        }

        return Ok(ApiResponse<object>.Ok(new
        {
            linked,
            created,
            skipped,
            createdIds
        }, $"Merged: linked {linked}, created {created}, skipped {skipped}."));
    }

    /// <summary>
    /// Find fuzzy duplicate pairs already in the catalog (for cleanup).
    /// </summary>
    [HttpGet("catalog-duplicates")]
    public async Task<ActionResult<ApiResponse<object>>> CatalogDuplicates([FromQuery] int limit = 50)
    {
        var take = Math.Clamp(limit, 1, 200);
        var rows = await db.InterviewQuestions.AsNoTracking()
            .Where(q => q.IsActive)
            .Select(q => new { q.Id, q.Title, q.TitleRussian, q.Category })
            .OrderBy(q => q.Id)
            .Take(1500)
            .ToListAsync();

        var pairs = new List<object>();
        for (var i = 0; i < rows.Count; i++)
        {
            for (var j = i + 1; j < rows.Count; j++)
            {
                var score = QuestionTitleMatcher.Score(
                    rows[i].Title, rows[i].TitleRussian,
                    rows[j].Title, rows[j].TitleRussian);
                if (score < QuestionTitleMatcher.SuggestThreshold)
                {
                    continue;
                }

                pairs.Add(new
                {
                    a = new { id = rows[i].Id, title = rows[i].Title, titleRussian = rows[i].TitleRussian, category = rows[i].Category },
                    b = new { id = rows[j].Id, title = rows[j].Title, titleRussian = rows[j].TitleRussian, category = rows[j].Category },
                    score = Math.Round(score, 3),
                    kind = QuestionTitleMatcher.MatchKind(score)
                });
            }
        }

        var top = pairs
            .OrderByDescending(p => ((dynamic)p).score)
            .Take(take)
            .ToList();

        return Ok(ApiResponse<object>.Ok(new { count = top.Count, pairs = top }));
    }

    /// <summary>
    /// Collapse two catalog questions: keep one, soft-deactivate the other, remap personal answers.
    /// </summary>
    [HttpPost("collapse")]
    public async Task<ActionResult<ApiResponse<object>>> Collapse([FromBody] CollapseDuplicateRequest body)
    {
        var userId = CurrentUserId;
        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        if (body is null || body.KeepId <= 0 || body.DropId <= 0 || body.KeepId == body.DropId)
        {
            return BadRequest(ApiResponse<object>.Fail("keepId and dropId are required and must differ."));
        }

        var keep = await db.InterviewQuestions.FirstOrDefaultAsync(q => q.Id == body.KeepId);
        var drop = await db.InterviewQuestions.FirstOrDefaultAsync(q => q.Id == body.DropId);
        if (keep is null || drop is null)
        {
            return NotFound(ApiResponse<object>.Fail("Question not found."));
        }

        // Remap UserContent: move drop → keep when keep has no row for that user.
        const string itemType = UserContentCleanup.InterviewQuestionType;
        var dropRows = await db.UserContents
            .Where(x => x.ItemType == itemType && x.ItemId == drop.Id)
            .ToListAsync();
        var remapped = 0;
        var removedDupContent = 0;
        foreach (var row in dropRows)
        {
            var existing = await db.UserContents.FirstOrDefaultAsync(x =>
                x.UserId == row.UserId && x.ItemType == itemType && x.ItemId == keep.Id);
            if (existing is null)
            {
                row.ItemId = keep.Id;
                row.UpdatedAtUtc = DateTime.UtcNow;
                remapped++;
            }
            else
            {
                // Keep the richer answer; drop the duplicate personal row.
                if (string.IsNullOrWhiteSpace(existing.MyAnswer) && !string.IsNullOrWhiteSpace(row.MyAnswer))
                {
                    existing.MyAnswer = row.MyAnswer;
                    existing.MyNotes = string.IsNullOrWhiteSpace(existing.MyNotes) ? row.MyNotes : existing.MyNotes;
                    existing.UpdatedAtUtc = DateTime.UtcNow;
                }

                db.UserContents.Remove(row);
                removedDupContent++;
            }
        }

        // Remap answer-access rows pointing at the dropped id.
        var accessRows = await db.AnswerAccessRequests
            .Where(r => r.ItemType == itemType && r.ItemId == drop.Id)
            .ToListAsync();
        foreach (var r in accessRows)
        {
            var clash = await db.AnswerAccessRequests.AnyAsync(x =>
                x.RequesterUserId == r.RequesterUserId
                && x.OwnerUserId == r.OwnerUserId
                && x.ItemType == itemType
                && x.ItemId == keep.Id);
            if (clash)
            {
                db.AnswerAccessRequests.Remove(r);
            }
            else
            {
                r.ItemId = keep.Id;
                r.UpdatedAtUtc = DateTime.UtcNow;
            }
        }

        // Fill empty bilingual fields on keep from drop when useful.
        if (string.IsNullOrWhiteSpace(keep.TitleRussian) && !string.IsNullOrWhiteSpace(drop.TitleRussian))
        {
            keep.TitleRussian = drop.TitleRussian;
        }

        if (string.IsNullOrWhiteSpace(keep.AnswerRussian) && !string.IsNullOrWhiteSpace(drop.AnswerRussian))
        {
            keep.AnswerRussian = drop.AnswerRussian;
        }

        if (string.IsNullOrWhiteSpace(keep.AnswerEnglish) && !string.IsNullOrWhiteSpace(drop.AnswerEnglish))
        {
            keep.AnswerEnglish = drop.AnswerEnglish;
        }

        drop.IsActive = false;
        drop.UpdatedAtUtc = DateTime.UtcNow;
        keep.UpdatedAtUtc = DateTime.UtcNow;
        await db.SaveChangesAsync();

        return Ok(ApiResponse<object>.Ok(new
        {
            keepId = keep.Id,
            dropId = drop.Id,
            remappedPersonal = remapped,
            removedDupPersonal = removedDupContent
        }, "Collapsed into one question."));
    }

    private async Task<SharedQuestionPack?> LoadPackAsync(string token)
    {
        if (string.IsNullOrWhiteSpace(token))
        {
            return null;
        }

        return await db.SharedQuestionPacks.AsNoTracking()
            .FirstOrDefaultAsync(p => p.Token == token);
    }

    private static List<QuestionPackItemDto> Deserialize(string json)
    {
        try
        {
            return JsonSerializer.Deserialize<List<QuestionPackItemDto>>(json, JsonOpts) ?? new();
        }
        catch
        {
            return new List<QuestionPackItemDto>();
        }
    }

    private static (int id, double score) FindBest(List<InterviewQuestion> catalog, QuestionPackItemDto item)
    {
        var bestId = 0;
        var bestScore = 0.0;
        foreach (var c in catalog)
        {
            var score = QuestionTitleMatcher.Score(item.Title, item.TitleRussian, c.Title, c.TitleRussian);
            if (item.SourceId is int sid && sid == c.Id)
            {
                score = Math.Max(score, 1.0);
            }

            if (score > bestScore)
            {
                bestScore = score;
                bestId = c.Id;
            }
        }

        return (bestId, bestScore);
    }

    private static QuestionPackItemDto MapPackItem(InterviewQuestion q) => new()
    {
        SourceId = q.Id,
        Title = q.Title,
        QuestionText = q.QuestionText,
        Category = q.Category,
        Difficulty = q.Difficulty,
        Tags = SplitList(q.Tags),
        AnswerEnglish = q.AnswerEnglish,
        AnswerRussian = q.AnswerRussian,
        MemoryCue = q.MemoryCue,
        CommonTrap = q.CommonTrap,
        FollowUpQuestions = SplitList(q.FollowUpQuestions),
        TitleRussian = q.TitleRussian,
        MemoryCueRussian = q.MemoryCueRussian,
        CommonTrapRussian = q.CommonTrapRussian,
        FollowUpQuestionsRussian = SplitList(q.FollowUpQuestionsRussian),
        Notes = q.Notes,
        SortOrder = q.SortOrder
    };

    private static List<string> SplitList(string raw) =>
        string.IsNullOrWhiteSpace(raw)
            ? new List<string>()
            : raw.Split(ListJoinSep, StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
                .ToList();

    private static string JoinList(IEnumerable<string>? values)
    {
        if (values is null)
        {
            return string.Empty;
        }

        return string.Join(ListJoinSep,
            values.Select(v => v.Trim()).Where(v => v.Length > 0).Distinct(StringComparer.OrdinalIgnoreCase));
    }

    private static string NormalizeDifficulty(string? difficulty)
    {
        var d = (difficulty ?? "Easy").Trim();
        return d is "Easy" or "Medium" or "Hard" ? d : "Easy";
    }

    private static string GenerateToken()
    {
        var bytes = RandomNumberGenerator.GetBytes(24);
        return Convert.ToBase64String(bytes)
            .Replace('+', '-')
            .Replace('/', '_')
            .TrimEnd('=');
    }
}
