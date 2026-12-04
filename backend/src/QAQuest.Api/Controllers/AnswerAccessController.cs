using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QAQuest.Api.Data;
using QAQuest.Api.Dtos;
using QAQuest.Api.Models;

namespace QAQuest.Api.Controllers;

/// <summary>
/// Access to personal answers: per question (ItemId &gt; 0) or all of a type (ItemId = 0).
/// Requester asks; owner grants/denies — or owner proactively grants all via grant-all.
/// </summary>
[ApiController]
[Route("api/answer-access")]
public class AnswerAccessController(AppDbContext db) : ControllerBase
{
    private static readonly string[] AllowedItemTypes = { "interview-question", "problem" };
    private static readonly HashSet<string> TerminalOrActive =
        new(StringComparer.OrdinalIgnoreCase) { "Pending", "Granted", "Denied" };

    private string? CurrentUserId =>
        Request.Headers.TryGetValue("X-User-Id", out var v) ? NormalizeEmail(v.ToString()) : null;

    private static string NormalizeEmail(string? raw) =>
        (raw ?? string.Empty).Trim().ToLowerInvariant();

    [HttpPost("request")]
    public async Task<ActionResult<ApiResponse<object>>> RequestAccess([FromBody] CreateAnswerAccessRequestBody body)
    {
        var requester = CurrentUserId;
        if (string.IsNullOrEmpty(requester))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        // ItemId 0 = all answers of this type; positive = one question.
        if (body is null || !AllowedItemTypes.Contains(body.ItemType, StringComparer.Ordinal) || body.ItemId < 0)
        {
            return BadRequest(ApiResponse<object>.Fail("Valid itemType and itemId (>= 0) are required."));
        }

        var owner = NormalizeEmail(body.OwnerUserId);
        if (string.IsNullOrEmpty(owner) || !owner.Contains('@'))
        {
            return BadRequest(ApiResponse<object>.Fail("Owner email is required."));
        }

        if (owner == requester)
        {
            return BadRequest(ApiResponse<object>.Fail("Cannot request access to your own answer."));
        }

        // Already covered by full access — no need for a per-question ping.
        if (body.ItemId > 0)
        {
            var full = await FindRowAsync(requester, owner, body.ItemType, itemId: 0);
            if (full is not null && string.Equals(full.Status, "Granted", StringComparison.OrdinalIgnoreCase))
            {
                return Ok(ApiResponse<object>.Ok(ToDto(full), "Full access already granted."));
            }
        }

        var now = DateTime.UtcNow;
        var row = await FindRowAsync(requester, owner, body.ItemType, body.ItemId);

        if (row is null)
        {
            row = new AnswerAccessRequest
            {
                RequesterUserId = requester,
                OwnerUserId = owner,
                ItemType = body.ItemType,
                ItemId = body.ItemId,
                Status = "Pending",
                CreatedAtUtc = now,
                UpdatedAtUtc = now
            };
            db.AnswerAccessRequests.Add(row);
        }
        else if (string.Equals(row.Status, "Granted", StringComparison.OrdinalIgnoreCase))
        {
            return Ok(ApiResponse<object>.Ok(ToDto(row), "Already granted."));
        }
        else if (string.Equals(row.Status, "Pending", StringComparison.OrdinalIgnoreCase))
        {
            return Ok(ApiResponse<object>.Ok(ToDto(row), "Request already pending."));
        }
        else
        {
            row.Status = "Pending";
            row.UpdatedAtUtc = now;
        }

        await db.SaveChangesAsync();
        return Ok(ApiResponse<object>.Ok(ToDto(row),
            body.ItemId == 0 ? "Full access requested." : "Access requested."));
    }

    /// <summary>
    /// Owner opens all personal answers of a type to a partner (no per-question requests needed).
    /// </summary>
    [HttpPost("grant-all")]
    public async Task<ActionResult<ApiResponse<object>>> GrantAll([FromBody] GrantAllAnswerAccessBody body)
    {
        var owner = CurrentUserId;
        if (string.IsNullOrEmpty(owner))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        var itemType = string.IsNullOrWhiteSpace(body?.ItemType) ? "interview-question" : body!.ItemType;
        if (!AllowedItemTypes.Contains(itemType, StringComparer.Ordinal))
        {
            return BadRequest(ApiResponse<object>.Fail("Valid itemType is required."));
        }

        var partner = NormalizeEmail(body?.PartnerUserId);
        if (string.IsNullOrEmpty(partner) || !partner.Contains('@'))
        {
            return BadRequest(ApiResponse<object>.Fail("Partner email is required."));
        }

        if (partner == owner)
        {
            return BadRequest(ApiResponse<object>.Fail("Cannot grant access to yourself."));
        }

        var now = DateTime.UtcNow;
        var row = await FindRowAsync(partner, owner, itemType, itemId: 0);
        if (row is null)
        {
            row = new AnswerAccessRequest
            {
                RequesterUserId = partner,
                OwnerUserId = owner,
                ItemType = itemType,
                ItemId = 0,
                Status = "Granted",
                CreatedAtUtc = now,
                UpdatedAtUtc = now
            };
            db.AnswerAccessRequests.Add(row);
        }
        else
        {
            row.Status = "Granted";
            row.UpdatedAtUtc = now;
        }

        await db.SaveChangesAsync();
        return Ok(ApiResponse<object>.Ok(ToDto(row), "Full access granted."));
    }

    [HttpGet("incoming")]
    public async Task<ActionResult<ApiResponse<object>>> Incoming()
    {
        var owner = CurrentUserId;
        if (string.IsNullOrEmpty(owner))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        var rows = await db.AnswerAccessRequests.AsNoTracking()
            .Where(r => r.OwnerUserId == owner)
            .OrderByDescending(r => r.UpdatedAtUtc)
            .Take(100)
            .ToListAsync();

        return Ok(ApiResponse<object>.Ok(await AttachTitlesAsync(rows)));
    }

    [HttpGet("outgoing")]
    public async Task<ActionResult<ApiResponse<object>>> Outgoing()
    {
        var requester = CurrentUserId;
        if (string.IsNullOrEmpty(requester))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        var rows = await db.AnswerAccessRequests.AsNoTracking()
            .Where(r => r.RequesterUserId == requester)
            .OrderByDescending(r => r.UpdatedAtUtc)
            .Take(100)
            .ToListAsync();

        return Ok(ApiResponse<object>.Ok(await AttachTitlesAsync(rows)));
    }

    [HttpGet("status")]
    public async Task<ActionResult<ApiResponse<object>>> Status(
        [FromQuery] string ownerUserId,
        [FromQuery] string itemType,
        [FromQuery] int itemId)
    {
        var requester = CurrentUserId;
        if (string.IsNullOrEmpty(requester))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        if (!AllowedItemTypes.Contains(itemType, StringComparer.Ordinal) || itemId < 0)
        {
            return BadRequest(ApiResponse<object>.Fail("Valid itemType and itemId are required."));
        }

        var owner = NormalizeEmail(ownerUserId);
        if (string.IsNullOrEmpty(owner))
        {
            return BadRequest(ApiResponse<object>.Fail("Owner email is required."));
        }

        var resolved = await ResolveAccessAsync(requester, owner, itemType, itemId);
        if (resolved is null)
        {
            return Ok(ApiResponse<object>.Ok(new
            {
                exists = false,
                status = (string?)null,
                scope = (string?)null
            }));
        }

        return Ok(ApiResponse<object>.Ok(new
        {
            exists = true,
            status = resolved.Status,
            id = resolved.Id,
            scope = resolved.ItemId == 0 ? "all" : "item"
        }));
    }

    [HttpPost("{id:int}/grant")]
    public async Task<ActionResult<ApiResponse<object>>> Grant(int id) =>
        await SetStatusAsync(id, "Granted");

    [HttpPost("{id:int}/deny")]
    public async Task<ActionResult<ApiResponse<object>>> Deny(int id) =>
        await SetStatusAsync(id, "Denied");

    /// <summary>
    /// When granting a single-item request, owner can upgrade to full access for that partner.
    /// </summary>
    [HttpPost("{id:int}/grant-all")]
    public async Task<ActionResult<ApiResponse<object>>> GrantAllFromRequest(int id)
    {
        var owner = CurrentUserId;
        if (string.IsNullOrEmpty(owner))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        var source = await db.AnswerAccessRequests.FirstOrDefaultAsync(r => r.Id == id);
        if (source is null)
        {
            return NotFound(ApiResponse<object>.Fail("Request not found."));
        }

        if (!string.Equals(source.OwnerUserId, owner, StringComparison.OrdinalIgnoreCase))
        {
            return StatusCode(StatusCodes.Status403Forbidden,
                ApiResponse<object>.Fail("Only the owner can change this request."));
        }

        var now = DateTime.UtcNow;
        source.Status = "Granted";
        source.UpdatedAtUtc = now;

        var full = await FindRowAsync(source.RequesterUserId, owner, source.ItemType, itemId: 0);
        if (full is null)
        {
            full = new AnswerAccessRequest
            {
                RequesterUserId = source.RequesterUserId,
                OwnerUserId = owner,
                ItemType = source.ItemType,
                ItemId = 0,
                Status = "Granted",
                CreatedAtUtc = now,
                UpdatedAtUtc = now
            };
            db.AnswerAccessRequests.Add(full);
        }
        else
        {
            full.Status = "Granted";
            full.UpdatedAtUtc = now;
        }

        await db.SaveChangesAsync();
        return Ok(ApiResponse<object>.Ok(ToDto(full), "Full access granted."));
    }

    [HttpGet("view")]
    public async Task<ActionResult<ApiResponse<object>>> View(
        [FromQuery] string ownerUserId,
        [FromQuery] string itemType,
        [FromQuery] int itemId)
    {
        var requester = CurrentUserId;
        if (string.IsNullOrEmpty(requester))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        if (!AllowedItemTypes.Contains(itemType, StringComparer.Ordinal) || itemId <= 0)
        {
            return BadRequest(ApiResponse<object>.Fail("Valid itemType and positive itemId are required."));
        }

        var owner = NormalizeEmail(ownerUserId);
        var access = await ResolveAccessAsync(requester, owner, itemType, itemId);
        if (access is null || !string.Equals(access.Status, "Granted", StringComparison.OrdinalIgnoreCase))
        {
            return StatusCode(StatusCodes.Status403Forbidden,
                ApiResponse<object>.Fail("Access not granted."));
        }

        var content = await db.UserContents.AsNoTracking().FirstOrDefaultAsync(x =>
            x.UserId == owner && x.ItemType == itemType && x.ItemId == itemId);

        return Ok(ApiResponse<object>.Ok(new
        {
            ownerUserId = owner,
            itemType,
            itemId,
            scope = access.ItemId == 0 ? "all" : "item",
            myAnswer = content?.MyAnswer ?? string.Empty,
            myNotes = content?.MyNotes ?? string.Empty,
            updatedAtUtc = content?.UpdatedAtUtc
        }));
    }

    private async Task<AnswerAccessRequest?> FindRowAsync(
        string requester,
        string owner,
        string itemType,
        int itemId) =>
        await db.AnswerAccessRequests.FirstOrDefaultAsync(r =>
            r.RequesterUserId == requester
            && r.OwnerUserId == owner
            && r.ItemType == itemType
            && r.ItemId == itemId);

    /// <summary>
    /// Prefer an explicit item grant; otherwise fall back to full-access (ItemId = 0).
    /// </summary>
    private async Task<AnswerAccessRequest?> ResolveAccessAsync(
        string requester,
        string owner,
        string itemType,
        int itemId)
    {
        AnswerAccessRequest? item = null;
        if (itemId > 0)
        {
            item = await db.AnswerAccessRequests.AsNoTracking().FirstOrDefaultAsync(r =>
                r.RequesterUserId == requester
                && r.OwnerUserId == owner
                && r.ItemType == itemType
                && r.ItemId == itemId);
            if (item is not null && string.Equals(item.Status, "Granted", StringComparison.OrdinalIgnoreCase))
            {
                return item;
            }
        }

        var all = await db.AnswerAccessRequests.AsNoTracking().FirstOrDefaultAsync(r =>
            r.RequesterUserId == requester
            && r.OwnerUserId == owner
            && r.ItemType == itemType
            && r.ItemId == 0);

        if (all is not null && string.Equals(all.Status, "Granted", StringComparison.OrdinalIgnoreCase))
        {
            return all;
        }

        // Show pending/denied for the specific item if present; else full-access row state.
        return item ?? all;
    }

    private async Task<ActionResult<ApiResponse<object>>> SetStatusAsync(int id, string status)
    {
        var owner = CurrentUserId;
        if (string.IsNullOrEmpty(owner))
        {
            return Unauthorized(ApiResponse<object>.Fail("X-User-Id header is required."));
        }

        if (!TerminalOrActive.Contains(status))
        {
            return BadRequest(ApiResponse<object>.Fail("Invalid status."));
        }

        var row = await db.AnswerAccessRequests.FirstOrDefaultAsync(r => r.Id == id);
        if (row is null)
        {
            return NotFound(ApiResponse<object>.Fail("Request not found."));
        }

        if (!string.Equals(row.OwnerUserId, owner, StringComparison.OrdinalIgnoreCase))
        {
            return StatusCode(StatusCodes.Status403Forbidden,
                ApiResponse<object>.Fail("Only the owner can change this request."));
        }

        row.Status = status;
        row.UpdatedAtUtc = DateTime.UtcNow;
        await db.SaveChangesAsync();
        return Ok(ApiResponse<object>.Ok(ToDto(row), status == "Granted" ? "Access granted." : "Access denied."));
    }

    private async Task<List<object>> AttachTitlesAsync(List<AnswerAccessRequest> rows)
    {
        var iqIds = rows
            .Where(r => r.ItemType == "interview-question" && r.ItemId > 0)
            .Select(r => r.ItemId)
            .Distinct()
            .ToArray();
        var problemIds = rows
            .Where(r => r.ItemType == "problem" && r.ItemId > 0)
            .Select(r => r.ItemId)
            .Distinct()
            .ToArray();

        var iqTitles = iqIds.Length == 0
            ? new Dictionary<int, string>()
            : await db.InterviewQuestions.AsNoTracking()
                .Where(q => iqIds.Contains(q.Id))
                .ToDictionaryAsync(q => q.Id, q => q.Title);

        var problemTitles = problemIds.Length == 0
            ? new Dictionary<int, string>()
            : await db.Problems.AsNoTracking()
                .Where(p => problemIds.Contains(p.Id))
                .ToDictionaryAsync(p => p.Id, p => p.Title);

        return rows.Select(r =>
        {
            string title;
            if (r.ItemId == 0)
            {
                title = r.ItemType == "interview-question"
                    ? "All interview answers"
                    : "All problem answers";
            }
            else if (r.ItemType == "interview-question" && iqTitles.TryGetValue(r.ItemId, out var tIq))
            {
                title = tIq;
            }
            else if (r.ItemType == "problem" && problemTitles.TryGetValue(r.ItemId, out var tP))
            {
                title = tP;
            }
            else
            {
                title = string.Empty;
            }

            return (object)new
            {
                id = r.Id,
                requesterUserId = r.RequesterUserId,
                ownerUserId = r.OwnerUserId,
                itemType = r.ItemType,
                itemId = r.ItemId,
                itemTitle = title,
                scope = r.ItemId == 0 ? "all" : "item",
                status = r.Status,
                createdAtUtc = r.CreatedAtUtc,
                updatedAtUtc = r.UpdatedAtUtc
            };
        }).ToList();
    }

    private static object ToDto(AnswerAccessRequest r) => new
    {
        id = r.Id,
        requesterUserId = r.RequesterUserId,
        ownerUserId = r.OwnerUserId,
        itemType = r.ItemType,
        itemId = r.ItemId,
        scope = r.ItemId == 0 ? "all" : "item",
        status = r.Status,
        createdAtUtc = r.CreatedAtUtc,
        updatedAtUtc = r.UpdatedAtUtc
    };
}
