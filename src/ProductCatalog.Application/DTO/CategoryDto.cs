namespace ProductCatalog.Application.DTO;

public record CategoryCreateDto(string Name, int? ParentCategoryId)
{
    public Category ToEntity() => new(Name, ParentCategoryId);
}

public record CategoryNode(int Id, string Name, List<CategoryNode> Children);