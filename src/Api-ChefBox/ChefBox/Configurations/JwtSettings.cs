namespace ChefBox.Configurations;

public class JwtSettings
{
    public string Secret { get; set; } = null!;
    public int ExpiresAt { get; set; }
}