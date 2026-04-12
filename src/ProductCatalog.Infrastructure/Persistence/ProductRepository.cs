using ProductCatalog.Application;

namespace ProductCatalog.Infrastructure.Persistence;

public class ProductRepository : IRepository<Product>
{
    private readonly AppDbContext _context;
    public ProductRepository(AppDbContext context) => _context = context;

    public IQueryable<Product> AsQueryable() => _context.Products.AsQueryable();
    
    public async Task<Product?> GetByIdAsync(int id) => await _context.Products.FindAsync(id);
    
    public async Task AddAsync(Product entity) 
    {
        await _context.Products.AddAsync(entity);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateAsync(Product entity)
    {
        _context.Products.Update(entity);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(int id)
    {
        var product = await GetByIdAsync(id);
        if (product != null)
        {
            _context.Products.Remove(product);
            await _context.SaveChangesAsync();
        }
    }
}