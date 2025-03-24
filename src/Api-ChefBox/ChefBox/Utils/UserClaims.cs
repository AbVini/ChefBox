using System.Security.Claims;

namespace ChefBox.Utils;

public static class UserClaims
{
    public static string Id(ClaimsPrincipal p)
    {
        return GetValue(p, "id") ?? "";
    }

    public static string Name(ClaimsPrincipal p)
    {
        return GetValue(p, ClaimTypes.Name) ?? "";
    }

    public static string Email(ClaimsPrincipal p)
    {
        return GetValue(p, ClaimTypes.Email) ?? "";
    }

    public static string Role(ClaimsPrincipal p)
    {
        return GetValue(p, ClaimTypes.Role) ?? "CUSTOMER";
    }

    private static string? GetValue(ClaimsPrincipal p, string type)
    {
        return p.Claims.FirstOrDefault(claim => claim.Type == type)?.Value ?? null;
    }
}