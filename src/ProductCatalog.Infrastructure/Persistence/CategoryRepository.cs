using ProductCatalog.Application;

namespace ProductCatalog.Infrastructure.Persistence;

public class CategoryRepository : IRepository<Category>
{
    // in-memory collection
    // TODO: change collection type to improve functionality and performance
    private readonly List<Category> _categories = new();

    public IQueryable<Category> AsQueryable() => _categories.AsQueryable();

    public Task<Category?> GetByIdAsync(int id) => 
        Task.FromResult(_categories.FirstOrDefault(c => c.Id == id));

    public Task AddAsync(Category entity)
    {
        int nextId = _categories.Any() ? _categories.Max(c => c.Id) + 1 : 1;
        _categories.Add(entity with { Id = nextId });
        return Task.CompletedTask;
    }

    public Task UpdateAsync(Category entity)
    {
        var index = _categories.FindIndex(c => c.Id == entity.Id);
        if (index != -1) _categories[index] = entity;
        return Task.CompletedTask;
    }

    public Task DeleteAsync(int id)
    {
        _categories.RemoveAll(c => c.Id == id);
        return Task.CompletedTask;
    }
}