namespace ProductCatalog.Infrastructure.Persistence;

public abstract class EfCoreRepository<T>(AppDbContext context) : IRepository<T> where T : class, IEntity
{
    public IQueryable<T> AsQueryable() => context.Set<T>().AsQueryable();
    
    public async Task<T?> GetByIdAsync(int id) => await context.Set<T>().FindAsync(id);
    
    public async Task AddAsync(T entity) 
    {
        await context.Set<T>().AddAsync(entity);
        await context.SaveChangesAsync();
    }

    public async Task UpdateAsync(T entity)
    {
        context.Set<T>().Update(entity);
        await context.SaveChangesAsync();
    }

    public async Task DeleteAsync(int id)
    {
        var product = await GetByIdAsync(id);
        if (product != null)
        {
            context.Set<T>().Remove(product);
            await context.SaveChangesAsync();
        }
    }
}