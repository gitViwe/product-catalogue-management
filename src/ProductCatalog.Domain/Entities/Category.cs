using System.ComponentModel.DataAnnotations;

namespace ProductCatalog.Domain.Entities;

public record Category(string Name, int? ParentCategoryId)
{
    [Key]
    public int Id { get; set; }
};