using ProductCatalog.Application.Extensions;
using ProductCatalog.Domain.Services;

namespace ProductCatalog.Application.Services;

public class ProductService(IRepository<Product> productRepo, CategoryService categoryService, IProductSearchEngine searchEngine)
{
    public async Task<ServiceResult<ProductReadDto>> CreateProductAsync(ProductCreateDto product)
    {
        var productEntity = product.ToEntity();
        var validation = ValidateProduct(productEntity);
        
        if (!validation.IsSuccess)
            return ServiceResult<ProductReadDto>.Failure(validation.Error);

        // update the path for sorting
        productEntity.CategoryPath = categoryService.GetFullHierarchyPath(productEntity.CategoryId);
        
        await productRepo.AddAsync(productEntity);
        return ServiceResult<ProductReadDto>.Success(ProductReadDto.FromEntity(productEntity));
    }
    
    public PagedResult<ProductReadDto> GetProductsAsync(int page = 1, int pageSize = 10, int? categoryId = null, string? name = null)
    {
        var query = productRepo.AsQueryable();

        query = query.FilterByCategory(categoryId);
        
        if (!string.IsNullOrWhiteSpace(name))
        {
            var weights = new Dictionary<string, double> { { "Name", 1.0 }, { "Description", 0.5 } };
            query = searchEngine.Filter(query, name, weights).AsQueryable();
        }

        int totalCount = query.Count();
    
        var items = query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(x => ProductReadDto.FromEntity(x))
            .ToList();
        
        items.Sort(); 

        return new PagedResult<ProductReadDto>(items, totalCount, page, pageSize);
    }

    public async Task<ProductReadDto?> GetProductByIdAsync(int id)
    {
        var product = await productRepo.GetByIdAsync(id);
        return product is not null ? ProductReadDto.FromEntity(product) : null;
    }

    public async Task<ServiceResult<ProductReadDto>> UpdateProductAsync(ProductUpdateDto dto)
    {
        // 1. Locate the existing entity
        var existingProduct = await productRepo.GetByIdAsync(dto.Id);
        if (existingProduct == null) 
            return ServiceResult<ProductReadDto>.Failure("Product not found");

        // 2. Reuse the validation logic (mapping DTO to the validation parameters)
        var validation = ValidateProduct(existingProduct);
        if (!validation.IsSuccess) 
            return ServiceResult<ProductReadDto>.Failure(validation.Error!);

        // 3. Hydrate the new category path if it changed
        var newPath = categoryService.GetFullHierarchyPath(dto.CategoryId);

        // 4. Map DTO changes to the entity
        dto.ApplyTo(existingProduct, newPath);

        await productRepo.UpdateAsync(existingProduct);
    
        return ServiceResult<ProductReadDto>.Success(ProductReadDto.FromEntity(existingProduct));
    }

    public async Task DeleteProductAsync(int id) => 
        await productRepo.DeleteAsync(id);

    private (bool IsSuccess, string Error) ValidateProduct(Product p) => (p, categoryService.GetFullHierarchyPath(p.CategoryId)) switch
        {
            ({ Price: <= 0 }, _) => (false, "Price must be positive"),
            ({ Name.Length: < 3 }, _) => (false, "Name is too short"),
            ({ Sku.Length: 0 }, _) => (false, "SKU is required"),
            (_, "") => (false, "Category does not exist"),
            _ => (true, string.Empty)
        };
}