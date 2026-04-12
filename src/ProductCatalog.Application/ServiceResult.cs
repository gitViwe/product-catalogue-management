namespace ProductCatalog.Application;

public record ServiceResult<T>(bool IsSuccess, T? Data, string? Error = null)
{
    public static ServiceResult<T> Success(T data) => new(true, data);
    public static ServiceResult<T> Failure(string error) => new(false, default, error);
}

public record PagedResult<T>(IEnumerable<T> Items, int TotalCount, int Page, int PageSize);