using Microsoft.AspNetCore.Mvc;
using ProductCatalog.Application;
using ProductCatalog.Application.DTO;
using ProductCatalog.Application.Services;

namespace ProductCatalog.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController(
    ProductService productService,
    ISearchCache cache) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll()
    {
        // Manual model binding
        var query = Request.Query["name"].ToString();
        var categoryId = int.TryParse(Request.Query["categoryId"], out var cId) ? cId : (int?)null;
        var page = int.TryParse(Request.Query["page"], out var p) ? p : 1;
        var pageSize = int.TryParse(Request.Query["pageSize"], out var ps) ? ps : 15;

        // Get base data from Service
        var products = productService.GetProductsAsync(page, pageSize, categoryId, query);

        // Update the cache
        var jsonResponse = System.Text.Json.JsonSerializer.Serialize(products);
        cache.Set(Request.QueryString.ToString(), jsonResponse);

        return Ok(products);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] ProductCreateDto product)
    {
        var result = await productService.CreateProductAsync(product);
        
        return result.IsSuccess 
            ? CreatedAtAction(nameof(Get), new { id = result.Data!.Id }, result.Data)
            : BadRequest(result.Error);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
    {
        var product = await productService.GetProductByIdAsync(id);
        return product == null ? NotFound() : Ok(product);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] ProductUpdateDto product)
    {
        if (id != product.Id) return BadRequest("ID mismatch");
        
        var result = await productService.UpdateProductAsync(product);
        return result.IsSuccess ? Ok(result.Data) : BadRequest(result.Error);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        await productService.DeleteProductAsync(id);
        return NoContent();
    }
}