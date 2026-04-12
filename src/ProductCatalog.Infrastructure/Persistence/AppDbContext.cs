namespace ProductCatalog.Infrastructure.Persistence;

public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
        Categories = Set<Category>();
        Products = Set<Product>();
    }

    public DbSet<Category> Categories { get; set; }
    public DbSet<Product> Products { get; set; }
}