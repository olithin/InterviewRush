using System.Text;
using System.Text.RegularExpressions;

namespace QAQuest.Api.Services;

/// <summary>
/// Lightweight bilingual title similarity for interview-question merge.
/// Exact-after-normalize → strong match; otherwise token Jaccard + edit distance.
/// </summary>
public static class QuestionTitleMatcher
{
    public const double AutoLinkThreshold = 0.90;
    public const double SuggestThreshold = 0.72;

    private static readonly Regex NonWord = new(@"[^\p{L}\p{Nd}]+", RegexOptions.Compiled | RegexOptions.CultureInvariant);
    private static readonly Regex LeadingOrdinal = new(@"^\d+\.\s+", RegexOptions.Compiled);

    private static readonly HashSet<string> StopWords = new(StringComparer.OrdinalIgnoreCase)
    {
        // EN
        "a", "an", "the", "and", "or", "of", "to", "in", "on", "for", "with", "what", "how", "why",
        "when", "where", "which", "is", "are", "do", "does", "did", "can", "could", "would", "should",
        "explain", "describe", "tell", "me", "about", "difference", "between", "vs", "versus",
        // RU
        "и", "или", "в", "во", "на", "с", "со", "к", "по", "для", "из", "от", "это", "что", "как",
        "почему", "когда", "где", "какой", "какая", "какие", "чем", "между", "про", "объясни",
        "опиши", "расскажи", "вчём", "вчем", "отличие", "отличия", "разница"
    };

    public static string Normalize(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return string.Empty;
        }

        var s = raw.Trim().Normalize(NormalizationForm.FormKC);
        s = LeadingOrdinal.Replace(s, string.Empty).Trim();
        s = s.ToLowerInvariant();
        s = NonWord.Replace(s, " ");
        var parts = s.Split(' ', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
            .Where(t => t.Length > 1 && !StopWords.Contains(t));
        return string.Join(' ', parts);
    }

    public static HashSet<string> Tokens(string? raw)
    {
        var n = Normalize(raw);
        if (n.Length == 0)
        {
            return new HashSet<string>(StringComparer.Ordinal);
        }

        return n.Split(' ', StringSplitOptions.RemoveEmptyEntries)
            .ToHashSet(StringComparer.Ordinal);
    }

    /// <summary>Best score comparing EN/RU titles on both sides.</summary>
    public static double Score(
        string? titleA,
        string? titleRuA,
        string? titleB,
        string? titleRuB)
    {
        var candidatesA = DistinctNonEmpty(titleA, titleRuA);
        var candidatesB = DistinctNonEmpty(titleB, titleRuB);
        var best = 0.0;
        foreach (var a in candidatesA)
        {
            foreach (var b in candidatesB)
            {
                best = Math.Max(best, PairScore(a, b));
            }
        }

        return best;
    }

    public static double PairScore(string a, string b)
    {
        var na = Normalize(a);
        var nb = Normalize(b);
        if (na.Length == 0 || nb.Length == 0)
        {
            return 0;
        }

        if (string.Equals(na, nb, StringComparison.Ordinal))
        {
            return 1.0;
        }

        // Containment after normalize (short topic inside longer phrasing).
        if (na.Contains(nb, StringComparison.Ordinal) || nb.Contains(na, StringComparison.Ordinal))
        {
            var shorter = Math.Min(na.Length, nb.Length);
            var longer = Math.Max(na.Length, nb.Length);
            var contain = 0.82 + 0.18 * (shorter / (double)longer);
            return Math.Min(0.98, contain);
        }

        var ta = Tokens(a);
        var tb = Tokens(b);
        var jaccard = Jaccard(ta, tb);
        var edit = 1.0 - NormalizedLevenshtein(na, nb);
        return Math.Max(jaccard, edit * 0.95);
    }

    private static IEnumerable<string> DistinctNonEmpty(params string?[] values) =>
        values
            .Where(v => !string.IsNullOrWhiteSpace(v))
            .Select(v => v!.Trim())
            .Distinct(StringComparer.OrdinalIgnoreCase);

    private static double Jaccard(HashSet<string> a, HashSet<string> b)
    {
        if (a.Count == 0 || b.Count == 0)
        {
            return 0;
        }

        var inter = a.Count(t => b.Contains(t));
        var union = a.Count + b.Count - inter;
        return union == 0 ? 0 : inter / (double)union;
    }

    private static double NormalizedLevenshtein(string a, string b)
    {
        if (a.Length == 0 && b.Length == 0)
        {
            return 0;
        }

        var dist = Levenshtein(a, b);
        return dist / (double)Math.Max(a.Length, b.Length);
    }

    private static int Levenshtein(string a, string b)
    {
        var n = a.Length;
        var m = b.Length;
        var prev = new int[m + 1];
        var curr = new int[m + 1];
        for (var j = 0; j <= m; j++)
        {
            prev[j] = j;
        }

        for (var i = 1; i <= n; i++)
        {
            curr[0] = i;
            for (var j = 1; j <= m; j++)
            {
                var cost = a[i - 1] == b[j - 1] ? 0 : 1;
                curr[j] = Math.Min(
                    Math.Min(curr[j - 1] + 1, prev[j] + 1),
                    prev[j - 1] + cost);
            }

            (prev, curr) = (curr, prev);
        }

        return prev[m];
    }

    public static string MatchKind(double score) =>
        score >= AutoLinkThreshold ? "exactish"
        : score >= SuggestThreshold ? "similar"
        : "new";
}
