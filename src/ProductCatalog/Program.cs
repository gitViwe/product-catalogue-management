using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using ProductCatalog.Application;
using ProductCatalog.Application.Services;
using ProductCatalog.Domain.Entities;
using ProductCatalog.Domain.Services;
using ProductCatalog.Infrastructure.Persistence;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// --- 1. Infrastructure & Persistence ---
builder.Services
    .AddDbContext<AppDbContext>(options => options.UseInMemoryDatabase("ProductCatalog"))
    .AddScoped<IRepository<Product>, ProductRepository>()
    .AddSingleton<IRepository<Category>, CategoryRepository>()
    .AddSingleton<IProductSearchEngine, ProductSearchEngine>()
    .AddScoped<ProductService>()
    .AddScoped<CategoryService>()
    .AddSingleton<ISearchCache, SearchCache>()
    .AddCors(options =>
    {
        options.AddDefaultPolicy(policy =>
        {
            policy.AllowAnyOrigin()
                .AllowAnyMethod()
                .AllowAnyHeader();
        });
    })
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
    });

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseMiddleware<SearchCacheMiddleware>();

app.UseCors();

app.UseAuthorization();

app.MapControllers();

app.Run();