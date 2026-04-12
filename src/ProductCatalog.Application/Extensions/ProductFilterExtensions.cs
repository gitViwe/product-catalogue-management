namespace ProductCatalog.Application.Extensions;

public static class ProductFilterExtensions
{
    public static IQueryable<Product> FilterByCategory(this IQueryable<Product> query, int? categoryId)
    {
        return categoryId.HasValue 
            ? query.Where(p => p.CategoryId == categoryId.Value) 
            : query;
    }
}