using System.Text;
using System.Text.RegularExpressions;
using QAQuest.Api.Data;
using QAQuest.Api.Models;
using QAQuest.Api.Seed;

namespace QAQuest.Api.Content;

/// <summary>
/// Imports interview Q&amp;A markdown files from <c>content/imports</c>.
/// <para>
/// Format: <c>## Category</c> starts a block, <c>### Title</c> starts a question, bold labels start answer sections
/// (<c>**English interview answer**</c>, <c>**Простое объяснение на русском**</c>, <c>**Memory cue**</c>,
/// <c>**Common trap**</c>, <c>**Possible follow-up questions**</c>).
/// Russian counterparts: <c>**Вопрос на русском**</c>, <c>**Ответ на русском**</c>, <c>**Подсказка для запоминания**</c>,
/// <c>**Типичная ловушка**</c>, <c>**Уточняющие вопросы**</c> (shown when the app content language is RU).
/// </para>
/// <para>
/// <c>**Tracks** testing, csharp, java, python, oop</c> placed right after a <c>##</c> heading sets the coach tracks for the whole
/// block; placed inside a question it overrides the block value for that question. Without any tracks a question goes
/// to the C# track (legacy behaviour).
/// </para>
/// <para>
/// Questions are matched by title: an existing row is updated (category, tags, answers), a new title is inserted.
/// </para>
/// </summary>
public sealed partial class InterviewQaMarkdownImporter(AppDbContext db)
{
    private const string ListJoinSep = "||";
    public const string CSharpInterviewTabTag = "csharp-interview-tab";

    /// <summary>Marks rows that come from markdown import (used by prune).</summary>
    public const string MarkdownImportTag = "qa-md-import";

    /// <summary>Imported rows are ordered after manually created ones, in file order.</summary>
    private const int SortOrderBase = 100_000;

    private const string EnglishLabel = "English interview answer";
    private const string RussianLabel = "Простое объяснение на русском";
    private const string RussianAnswerLabel = "Ответ на русском";
    private const string MemoryLabel = "Memory cue";
    private const string TrapLabel = "Common trap";
    private const string FollowUpLabel = "Possible follow-up questions";
    private const string TitleRuLabel = "Вопрос на русском";
    private const string MemoryRuLabel = "Подсказка для запоминания";
    private const string TrapRuLabel = "Типичная ловушка";
    private const string FollowUpRuLabel = "Уточняющие вопросы";
    private const string TracksLabel = "Tracks";
    private const string DifficultyLabel = "Difficulty";

    private static readonly Dictionary<string, string> TrackTags = new(StringComparer.OrdinalIgnoreCase)
    {
        ["csharp"] = CSharpInterviewTabTag,
        ["c#"] = CSharpInterviewTabTag,
        ["java"] = InterviewLanguageDemoSeed.JavaInterviewTabTag,
        ["python"] = InterviewLanguageDemoSeed.PythonInterviewTabTag,
        ["oop"] = InterviewLanguageDemoSeed.OopInterviewTabTag,
        ["testing"] = InterviewLanguageDemoSeed.TestingInterviewTabTag,
        ["theory"] = InterviewLanguageDemoSeed.TestingInterviewTabTag,
    };

    private static readonly HashSet<string> AllTrackTags = new(TrackTags.Values, StringComparer.Ordinal)
    {
        MarkdownImportTag
    };

    [GeneratedRegex(@"^\*\*(.+?)\*\*\s*(.*)$", RegexOptions.CultureInvariant)]
    private static partial Regex BoldSectionRegex();

    public InterviewQaImportResult ImportFiles(
        IReadOnlyList<string> filePaths,
        bool pruneMissing,
        CancellationToken cancellationToken = default)
    {
        var result = new InterviewQaImportResult();
        if (filePaths.Count == 0)
        {
            result.Errors.Add("No markdown files to import.");
            return result;
        }

        var parsed = new List<ParsedQuestion>();
        foreach (var path in filePaths)
        {
            if (!File.Exists(path))
            {
                result.Errors.Add($"File not found: {path}");
                continue;
            }

            string[] lines;
            try
            {
                lines = File.ReadAllLines(path, Encoding.UTF8);
            }
            catch (Exception ex)
            {
                result.Errors.Add($"Failed to read {path}: {ex.Message}");
                continue;
            }

            var fileName = Path.GetFileName(path);
            var fromFile = ParseLines(lines, fileName, result);
            result.Files.Add($"{fileName}: {fromFile.Count} questions");
            parsed.AddRange(fromFile);
        }

        if (parsed.Count == 0)
        {
            return result;
        }

        Persist(parsed, result, cancellationToken);

        if (pruneMissing)
        {
            Prune(parsed.Select(p => p.Title.Trim()).ToHashSet(StringComparer.Ordinal), result);
        }

        return result;
    }

    private static List<ParsedQuestion> ParseLines(
        IReadOnlyList<string> lines,
        string fileName,
        InterviewQaImportResult result)
    {
        var list = new List<ParsedQuestion>();
        var category = "General";
        var blockTracks = new List<string>();
        var blockHasQuestion = false;
        var currentField = (string?)null;
        var buffer = new List<string>();
        var rx = BoldSectionRegex();

        void CommitBuffer()
        {
            if (list.Count < 1 || currentField is null)
            {
                buffer.Clear();
                return;
            }

            var last = list[^1];
            var body = string.Join("\n", buffer).Trim();
            buffer.Clear();
            switch (currentField)
            {
                case FollowUpLabel:
                    foreach (var line in body.Split('\n'))
                    {
                        var t = line.Trim();
                        if (t.Length < 1)
                        {
                            continue;
                        }

                        last.FollowUps.Add(t.StartsWith("- ", StringComparison.Ordinal) ? t[2..].Trim() : t);
                    }
                    break;
                case FollowUpRuLabel:
                    foreach (var line in body.Split('\n'))
                    {
                        var t = line.Trim();
                        if (t.Length < 1)
                        {
                            continue;
                        }

                        last.FollowUpsRu.Add(t.StartsWith("- ", StringComparison.Ordinal) ? t[2..].Trim() : t);
                    }
                    break;
                case TitleRuLabel:
                    last.TitleRu = body;
                    break;
                case MemoryRuLabel:
                    last.MemoryRu = body;
                    break;
                case TrapRuLabel:
                    last.TrapRu = body;
                    break;
                case EnglishLabel:
                    last.English = body;
                    break;
                case RussianLabel:
                case RussianAnswerLabel:
                    last.Russian = body;
                    break;
                case MemoryLabel:
                    last.Memory = body;
                    break;
                case TrapLabel:
                    last.Trap = body;
                    break;
            }
        }

        List<string> ParseTracks(string value, int lineNo)
        {
            var tags = new List<string>();
            foreach (var raw in value.Split(new[] { ',', ';', '|' }, StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
            {
                if (TrackTags.TryGetValue(raw, out var tag))
                {
                    if (!tags.Contains(tag))
                    {
                        tags.Add(tag);
                    }
                }
                else
                {
                    result.Errors.Add($"{fileName}:{lineNo}: unknown track '{raw}' (use testing, csharp, java, python, oop).");
                }
            }

            return tags;
        }

        for (var i = 0; i < lines.Count; i++)
        {
            var line = lines[i];
            var lineNo = i + 1;

            if (line.StartsWith("### ", StringComparison.Ordinal))
            {
                var qTitle = line[4..].Trim();
                CommitBuffer();
                currentField = null;
                if (qTitle.Length < 1)
                {
                    result.Errors.Add($"{fileName}:{lineNo}: '###' with an empty title.");
                    continue;
                }

                list.Add(new ParsedQuestion
                {
                    Category = category,
                    Title = qTitle,
                    Tracks = [.. blockTracks],
                    SourceFile = fileName
                });
                blockHasQuestion = true;
                continue;
            }

            if (line.StartsWith("## ", StringComparison.Ordinal))
            {
                CommitBuffer();
                currentField = null;
                category = line[3..].Trim();
                if (category.Length < 1)
                {
                    category = "General";
                }

                blockTracks = [];
                blockHasQuestion = false;
                continue;
            }

            if (line.StartsWith("# ", StringComparison.Ordinal))
            {
                // Document title: not part of any answer.
                CommitBuffer();
                currentField = null;
                continue;
            }

            var m = rx.Match(line);
            if (m.Success)
            {
                var label = m.Groups[1].Value.Trim();
                var sameLine = m.Groups[2].Value.Trim();

                if (string.Equals(label, TracksLabel, StringComparison.OrdinalIgnoreCase))
                {
                    CommitBuffer();
                    currentField = null;
                    var tracks = ParseTracks(sameLine, lineNo);
                    if (!blockHasQuestion)
                    {
                        blockTracks = tracks;
                    }
                    else
                    {
                        list[^1].Tracks = tracks;
                    }

                    continue;
                }

                if (list.Count < 1 || !blockHasQuestion)
                {
                    continue;
                }

                if (string.Equals(label, DifficultyLabel, StringComparison.OrdinalIgnoreCase))
                {
                    CommitBuffer();
                    currentField = null;
                    if (sameLine.Length > 0)
                    {
                        list[^1].Difficulty = sameLine;
                    }

                    continue;
                }

                CommitBuffer();
                currentField = label;
                if (sameLine.Length > 0)
                {
                    buffer.Add(sameLine);
                }

                continue;
            }

            if (list.Count > 0 && currentField is not null)
            {
                buffer.Add(line);
            }
        }

        CommitBuffer();

        if (list.Count < 1)
        {
            result.Errors.Add($"{fileName}: no questions found (no '###' headings).");
        }

        return list;
    }

    private static string JoinList(IEnumerable<string> items) =>
        string.Join(ListJoinSep, items
            .Select(s => s.Trim())
            .Where(s => s.Length > 0));

    private static List<string> SplitList(string value) =>
        value.Split(ListJoinSep, StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList();

    /// <summary>Import track tags + marker; tags added by hand (not track tags) are kept.</summary>
    private static string BuildTags(IReadOnlyList<string> tracks, string existingTags)
    {
        var tags = new List<string>();
        if (tracks.Count > 0)
        {
            tags.AddRange(tracks);
        }
        else
        {
            tags.Add(CSharpInterviewTabTag);
        }

        tags.Add(MarkdownImportTag);
        foreach (var t in SplitList(existingTags))
        {
            if (!AllTrackTags.Contains(t) && !tags.Contains(t))
            {
                tags.Add(t);
            }
        }

        return JoinList(tags);
    }

    private void Persist(
        IReadOnlyList<ParsedQuestion> items,
        InterviewQaImportResult result,
        CancellationToken cancellationToken)
    {
        var now = DateTime.UtcNow;
        var order = SortOrderBase;
        var batchTitles = new HashSet<string>(StringComparer.Ordinal);

        foreach (var item in items)
        {
            cancellationToken.ThrowIfCancellationRequested();
            var t = item.Title.Trim();
            if (t.Length > 500)
            {
                t = t[..500];
            }

            if (!batchTitles.Add(t))
            {
                result.Skipped++;
                result.Errors.Add($"Duplicate title in source files ({item.SourceFile}): {t}");
                continue;
            }

            var english = item.English.Trim();
            if (english.Length < 1)
            {
                result.Errors.Add($"Warning ({item.SourceFile}): no English answer for: {t}");
            }

            // The question statement is only the question itself; the answer lives in AnswerEnglish / AnswerRussian.
            var questionText = t;

            order += 10;
            var row = db.InterviewQuestions.FirstOrDefault(x => x.Title == t);
            if (row is null)
            {
                row = new InterviewQuestion
                {
                    Title = t,
                    Notes = string.Empty,
                    IsPublished = true,
                    CreatedAtUtc = now
                };
                db.InterviewQuestions.Add(row);
                result.Created++;
            }
            else
            {
                result.Updated++;
            }

            row.QuestionText = questionText;
            row.Category = string.IsNullOrWhiteSpace(item.Category) ? "General" : item.Category.Trim();
            row.Difficulty = string.IsNullOrWhiteSpace(item.Difficulty) ? "Medium" : item.Difficulty.Trim();
            row.Tags = BuildTags(item.Tracks, row.Tags);
            row.AnswerEnglish = english;
            row.AnswerRussian = item.Russian.Trim();
            row.MemoryCue = item.Memory.Trim();
            row.CommonTrap = item.Trap.Trim();
            row.FollowUpQuestions = JoinList(item.FollowUps);
            row.TitleRussian = item.TitleRu.Trim();
            row.MemoryCueRussian = item.MemoryRu.Trim();
            row.CommonTrapRussian = item.TrapRu.Trim();
            row.FollowUpQuestionsRussian = JoinList(item.FollowUpsRu);
            row.SortOrder = order;
            row.IsActive = true;
            row.UpdatedAtUtc = now;
        }

        if (result.Created > 0 || result.Updated > 0)
        {
            db.SaveChanges();
        }
    }

    /// <summary>
    /// Soft-deletes (IsActive = false) previously imported questions whose titles are no longer in the files:
    /// rows tagged <see cref="MarkdownImportTag"/>, and legacy rows created by the old importer (tag exactly
    /// <see cref="CSharpInterviewTabTag"/>).
    /// </summary>
    private void Prune(HashSet<string> keepTitles, InterviewQaImportResult result)
    {
        var candidates = db.InterviewQuestions
            .Where(x => x.IsActive
                        && (x.Tags == CSharpInterviewTabTag || x.Tags.Contains(MarkdownImportTag)))
            .ToList();

        var now = DateTime.UtcNow;
        foreach (var row in candidates)
        {
            if (keepTitles.Contains(row.Title))
            {
                continue;
            }

            row.IsActive = false;
            row.UpdatedAtUtc = now;
            result.Deactivated.Add(row.Title);
        }

        if (result.Deactivated.Count > 0)
        {
            db.SaveChanges();
        }
    }

    private sealed class ParsedQuestion
    {
        public string Category { get; init; } = "General";
        public string Title { get; init; } = string.Empty;
        public string SourceFile { get; init; } = string.Empty;
        public List<string> Tracks { get; set; } = [];
        public string Difficulty { get; set; } = string.Empty;
        public string English { get; set; } = string.Empty;
        public string Russian { get; set; } = string.Empty;
        public string Memory { get; set; } = string.Empty;
        public string Trap { get; set; } = string.Empty;
        public List<string> FollowUps { get; } = [];
        public string TitleRu { get; set; } = string.Empty;
        public string MemoryRu { get; set; } = string.Empty;
        public string TrapRu { get; set; } = string.Empty;
        public List<string> FollowUpsRu { get; } = [];
    }
}

public sealed class InterviewQaImportResult
{
    public List<string> Files { get; } = [];
    public int Created { get; set; }
    public int Updated { get; set; }
    public int Skipped { get; set; }
    public List<string> Deactivated { get; } = [];
    public List<string> Errors { get; } = [];
}
