namespace ProductCatalog.Infrastructure.Persistence;

public class ProductRepository(AppDbContext context) : EfCoreRepository<Product>(context);