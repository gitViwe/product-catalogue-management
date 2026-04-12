namespace ProductCatalog.Domain.Services;

public interface IProductSearchEngine
{
    IEnumerable<T> Filter<T>(IEnumerable<T> items, string searchNameqQuery, Dictionary<string, double> weights) where T : class;
}

public class ProductSearchEngine : IProductSearchEngine
{
    const double FuzzMatchThreshold = 0.3;
    public IEnumerable<T> Filter<T>(IEnumerable<T> items, string searchNameqQuery, Dictionary<string, double> weights) where T : class
    {
        if (string.IsNullOrWhiteSpace(searchNameqQuery)) return items;

        return items
            .Select(item => new { Item = item, Score = CalculateScore(item, searchNameqQuery, weights) })
            .Where(x => x.Score > FuzzMatchThreshold)
            .OrderByDescending(x => x.Score)
            .Select(x => x.Item);
    }

    // Levenshtein Distance algorithm
    private double CalculateScore<T>(T item, string query, Dictionary<string, double> weights)
    {
        double totalScore = 0;
        var properties = typeof(T).GetProperties();

        foreach (var weight in weights)
        {
            var prop = properties.FirstOrDefault(p => p.Name == weight.Key);
            var value = prop?.GetValue(item)?.ToString();

            if (string.IsNullOrEmpty(value)) continue;

            double similarity = GetSimilarity(value.ToLower(), query.ToLower());
            totalScore += similarity * weight.Value;
        }

        return totalScore;
    }

    private double GetSimilarity(string source, string target)
    {
        if (source.Contains(target)) return 1.0;

        int distance = ComputeLevenshteinDistance(source, target);
        int maxLength = Math.Max(source.Length, target.Length);
        
        return 1.0 - (double)distance / maxLength;
    }

    private int ComputeLevenshteinDistance(string s, string t)
    {
        int n = s.Length;
        int m = t.Length;
        int[,] d = new int[n + 1, m + 1];

        if (n == 0) return m;
        if (m == 0) return n;

        for (int i = 0; i <= n; d[i, 0] = i++) ;
        for (int j = 0; j <= m; d[0, j] = j++) ;

        for (int i = 1; i <= n; i++)
        {
            for (int j = 1; j <= m; j++)
            {
                int cost = (t[j - 1] == s[i - 1]) ? 0 : 1;
                d[i, j] = Math.Min(
                    Math.Min(d[i - 1, j] + 1, d[i, j - 1] + 1),
                    d[i - 1, j - 1] + cost);
            }
        }
        return d[n, m];
    }
}