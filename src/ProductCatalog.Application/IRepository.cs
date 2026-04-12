namespace ProductCatalog.Application;

public interface IRepository<T> where T : class, IEntity
{
    IQueryable<T> AsQueryable();
    Task<T?> GetByIdAsync(int id);
    Task AddAsync(T entity);
    Task UpdateAsync(T entity);
    Task DeleteAsync(int id);
}