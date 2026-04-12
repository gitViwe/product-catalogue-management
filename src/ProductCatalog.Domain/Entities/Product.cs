using System.ComponentModel.DataAnnotations;

namespace ProductCatalog.Domain.Entities;

public class Product : IComparable<Product>, IEntity
{
    [Key]
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string Sku { get; set; }
    public string? Description { get; set; }
    public decimal Price { get; set; }
    
    public int StockQuantity 
    { 
        get; 
        set => field = value < 0 ? 0 : value; 
    }

    public int CategoryId { get; set; }
    
    public string CategoryPath { get; set; } = string.Empty;

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public int CompareTo(Product? other)
    {
        if (other is null) return 1;

        // Primary Sort: Hierarchical Category Path
        int categoryComparison = string.Compare(CategoryPath, other.CategoryPath, StringComparison.OrdinalIgnoreCase);
        if (categoryComparison != 0) return categoryComparison;

        // Secondary Sort: Product Name
        return string.Compare(Name, other.Name, StringComparison.OrdinalIgnoreCase);
    }
}