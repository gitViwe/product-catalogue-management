using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using ProductCatalog.Application.DTO;
using ProductCatalog.Application.Services;
using ProductCatalog.Serialization;

namespace ProductCatalog.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController(CategoryService categoryService) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(categoryService.GetCategories());
    
    [HttpGet("tree")]
    public IActionResult GetTree()
    {
        var tree = categoryService.GetCategoryTree();
        
        var options = new JsonSerializerOptions { WriteIndented = true };
        options.Converters.Add(new CategoryTreeConverter());

        return new JsonResult(tree, options);
    }
    
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CategoryCreateDto category)
    {
        await categoryService.CreateCategoryAsync(category);
        return Ok(category);
    }
}