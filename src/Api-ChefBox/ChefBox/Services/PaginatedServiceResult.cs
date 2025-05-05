namespace ChefBox.Services;

public class PaginatedServiceResult<T> : ServiceResult<T>
{
    public PaginatedServiceResult() : base()
    {
    }

    public PaginatedServiceResult(T data, int totalRecords) : base(data)
    {
        TotalRecords = totalRecords;
    }

    public int TotalRecords { get; set; } = 0;

    public new PaginatedServiceResult<T> SetSuccess(T data, int totalRecords)
    {
        base.SetSuccess(data);
        TotalRecords = totalRecords;
        return this;
    }
}