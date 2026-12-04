namespace QAQuest.Api.Dtos;

public class CreateAnswerAccessRequestBody
{
    /// <summary>Owner email whose personal answer is requested.</summary>
    public string OwnerUserId { get; set; } = string.Empty;

    public string ItemType { get; set; } = string.Empty;

    /// <summary>Positive = one item; 0 = all items of this type.</summary>
    public int ItemId { get; set; }
}

/// <summary>Owner proactively opens all personal answers of a type to a partner.</summary>
public class GrantAllAnswerAccessBody
{
    public string PartnerUserId { get; set; } = string.Empty;

    public string ItemType { get; set; } = "interview-question";
}
