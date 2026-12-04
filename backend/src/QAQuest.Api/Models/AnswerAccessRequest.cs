namespace QAQuest.Api.Models;

/// <summary>
/// Per-question request to read another user's personal answer (UserContent.MyAnswer).
/// Requester asks; owner grants or denies. Catalog InterviewQuestion stays global and separate.
/// </summary>
public class AnswerAccessRequest
{
    public int Id { get; set; }

    /// <summary>Email of the person who wants to see the answer.</summary>
    public string RequesterUserId { get; set; } = string.Empty;

    /// <summary>Email of the person whose answer is requested.</summary>
    public string OwnerUserId { get; set; } = string.Empty;

    /// <summary>"interview-question" or "problem".</summary>
    public string ItemType { get; set; } = string.Empty;

    /// <summary>Positive = one item; 0 = all items of ItemType for this owner.</summary>
    public int ItemId { get; set; }

    /// <summary>Pending | Granted | Denied</summary>
    public string Status { get; set; } = "Pending";

    public DateTime CreatedAtUtc { get; set; }

    public DateTime UpdatedAtUtc { get; set; }
}
