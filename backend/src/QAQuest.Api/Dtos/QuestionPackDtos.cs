namespace QAQuest.Api.Dtos;

public class CreateQuestionPackRequest
{
    /// <summary>Optional explicit ids. If empty, uses tag filter or all active.</summary>
    public List<int>? QuestionIds { get; set; }

    /// <summary>Optional tag filter (e.g. csharp, testing).</summary>
    public string? Tag { get; set; }
}

public class QuestionPackItemDto
{
    public int? SourceId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string QuestionText { get; set; } = string.Empty;
    public string Category { get; set; } = "General";
    public string Difficulty { get; set; } = "Easy";
    public List<string> Tags { get; set; } = new();
    public string AnswerEnglish { get; set; } = string.Empty;
    public string AnswerRussian { get; set; } = string.Empty;
    public string MemoryCue { get; set; } = string.Empty;
    public string CommonTrap { get; set; } = string.Empty;
    public List<string> FollowUpQuestions { get; set; } = new();
    public string TitleRussian { get; set; } = string.Empty;
    public string MemoryCueRussian { get; set; } = string.Empty;
    public string CommonTrapRussian { get; set; } = string.Empty;
    public List<string> FollowUpQuestionsRussian { get; set; } = new();
    public string Notes { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}

public class MergePreviewDecision
{
    public int Index { get; set; }
    /// <summary>link | create | skip</summary>
    public string Action { get; set; } = "create";
    public int? TargetId { get; set; }
}

public class MergeApplyRequest
{
    public string Token { get; set; } = string.Empty;
    public List<MergePreviewDecision>? Decisions { get; set; }
}

public class CollapseDuplicateRequest
{
    public int KeepId { get; set; }
    public int DropId { get; set; }
}
