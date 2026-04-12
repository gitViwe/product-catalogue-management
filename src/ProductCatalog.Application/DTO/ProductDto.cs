namespace ProductCatalog.Application.DTO;

public record ProductCreateDto(string Name, string Sku, string Description, decimal Price, int StockQuantity, int CategoryId)
{
    public Product ToEntity() => new()
    {
        Name = Name,
        Sku = Sku,
        Description = Description,
        Price = Price,
        StockQuantity = StockQuantity,
        CategoryId = CategoryId,
        UpdatedAt = DateTime.UtcNow
    };
}

public record ProductReadDto(int Id, string Name, string Sku, string Description, decimal Price, int StockQuantity, int CategoryId, string CategoryPath)
{
    public static ProductReadDto FromEntity(Product p) => 
        new(p.Id, p.Name, p.Sku, p.Description, p.Price, p.StockQuantity, p.CategoryId, p.CategoryPath);
}

public record ProductUpdateDto(
    int Id, 
    string Name, 
    string Sku, 
    string Description, 
    decimal Price, 
    int StockQuantity, 
    int CategoryId)
{
    public void ApplyTo(Product entity, string categoryPath)
    {
        entity.Name = Name;
        entity.Sku = Sku;
        entity.Description = Description;
        entity.Price = Price;
        entity.StockQuantity = StockQuantity;
        entity.CategoryId = CategoryId;
        entity.CategoryPath = categoryPath;
        entity.UpdatedAt = DateTime.UtcNow; // Maintain the audit trail
    }
}