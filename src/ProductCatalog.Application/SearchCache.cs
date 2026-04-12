using System.Collections.Concurrent;

namespace ProductCatalog.Application;

public interface ISearchCache
{
    bool TryGet(string key, out string? value);
    void Set(string key, string value);
}

public class SearchCache : ISearchCache
{
    private readonly ConcurrentDictionary<string, string> _store = new();
    public bool TryGet(string key, out string? value) => _store.TryGetValue(key, out value);
    public void Set(string key, string value) => _store.TryAdd(key, value);
}