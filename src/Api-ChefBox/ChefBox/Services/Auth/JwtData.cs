namespace ChefBox.Services.Auth;

public class JwtData
{
    public string Token { get; set; } = string.Empty;
    public DateTime ValidFrom { get; set; }
    public DateTime ValidTo { get; set; }
}