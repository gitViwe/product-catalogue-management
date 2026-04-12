namespace ProductCatalog.Application.Services;

public class CategoryService(IRepository<Category> categoryRepo)
{
    public List<CategoryNode> GetCategories()
    {
        return categoryRepo
            .AsQueryable()
            .Select(cat => new CategoryNode(cat.Id, cat.Name, new List<CategoryNode>()))
            .ToList();
    }
    
    public List<CategoryNode> GetCategoryTree()
    {
        var allCategories = categoryRepo.AsQueryable().ToList();
        
        // Root nodes are those without a ParentId
        return allCategories
            .Where(c => c.ParentCategoryId == null)
            .Select(c => MapToNode(c, allCategories))
            .ToList();
    }
    
    public async Task<ServiceResult<CategoryCreateDto>> CreateCategoryAsync(CategoryCreateDto category)
    {
        await categoryRepo.AddAsync(category.ToEntity());
        return ServiceResult<CategoryCreateDto>.Success(category);
    }

    private static CategoryNode MapToNode(Category category, List<Category> allCategories)
    {
        return new CategoryNode(
            category.Id,
            category.Name,
            allCategories
                .Where(c => c.ParentCategoryId == category.Id)
                .Select(c => MapToNode(c, allCategories)) // Recursive Call
                .ToList()
        );
    }

    // Helper for Product sorting: Generates "Electronics > Laptops"
    public string GetFullHierarchyPath(int categoryId)
    {
        var allCategories = categoryRepo.AsQueryable().ToList();
        var pathParts = new List<string>();
        var current = allCategories.FirstOrDefault(c => c.Id == categoryId);

        while (current != null)
        {
            pathParts.Insert(0, current.Name);
            current = allCategories.FirstOrDefault(c => c.Id == (current.ParentCategoryId ?? -1));
        }

        return string.Join(" > ", pathParts);
    }
}