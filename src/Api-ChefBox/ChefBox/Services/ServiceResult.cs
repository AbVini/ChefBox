namespace ChefBox.Services;

public class ServiceResult<T>
{
    public ServiceResult()
    {
    }

    public ServiceResult(T data)
    {
        Data = data;
    }

    public bool Success { get; set; } = true;
    public string Message { get; set; } = string.Empty;

    public T? Data;

    public ServiceResult<T> SetError(string message)
    {
        Success = false;
        Message = message;
        return this;
    }

    public ServiceResult<T> SetSuccess(T data)
    {
        Data = data;
        return this;
    }

    public object GetErroResult(string? message = "")
    {
        return new { Error = true, Message = !string.IsNullOrEmpty(message) ? message : Message };
    }
}