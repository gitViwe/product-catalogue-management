using System.ComponentModel.DataAnnotations;

namespace ProductCatalog.Domain.Entities;

public record Category(string Name, int? ParentCategoryId) : IEntity
{
    [Key]
    public int Id { get; set; }
};