namespace QAQuest.Api.Models;

/// <summary>
/// Snapshot pack of interview questions for share + smart merge (titles may differ wording).
/// PayloadJson holds a JSON array of pack items (full fields needed to create missing rows).
/// </summary>
public class SharedQuestionPack
{
    public string Token { get; set; } = string.Empty;

    public string OwnerUserId { get; set; } = string.Empty;

    public string PayloadJson { get; set; } = "[]";

    public DateTime CreatedAtUtc { get; set; }
}
