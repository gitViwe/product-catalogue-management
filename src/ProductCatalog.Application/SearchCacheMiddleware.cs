using Microsoft.AspNetCore.Http;
using ProductCatalog.Application;

namespace ProductCatalog.Application;

public class SearchCacheMiddleware(RequestDelegate next, ISearchCache cache)
{
    public async Task InvokeAsync(HttpContext context)
    {
        if (context.Request.Path.StartsWithSegments("/api/products/search") && context.Request.Method == "GET")
        {
            string key = context.Request.QueryString.ToString();
            
            if (cache.TryGet(key, out var cachedJson))
            {
                context.Response.ContentType = "application/json";
                await context.Response.WriteAsync(cachedJson!);
                return;
            }
        }

        await next(context);
    }
}