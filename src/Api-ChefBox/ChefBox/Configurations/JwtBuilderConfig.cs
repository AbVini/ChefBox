using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

namespace ChefBox.Configurations;

public static class JwtBuilderConfig
{
    public static void Apply(WebApplicationBuilder builder)
    {
        JwtSettings settings;

        var jwtSection = builder.Configuration.GetSection("Jwt");
        if (jwtSection.Exists() && jwtSection.GetChildren().Any())
        {
            settings = jwtSection.Get<JwtSettings>();
        }
        else
        {
            settings = new JwtSettings
            {
                Secret = builder.Configuration["Jwt__Secret"] ?? throw new InvalidOperationException("JWT Secret not configured"),
                ExpiresAt = int.TryParse(builder.Configuration["Jwt__ExpiresAt"], out var expires) ? expires : 24
            };
        }

        if (string.IsNullOrEmpty(settings.Secret))
        {
            throw new InvalidOperationException("JWT Secret not configured");
        }

        builder.Services
            .AddAuthentication(authOptions =>
            {
                authOptions.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                authOptions.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            })
            .AddJwtBearer(bearerOptions =>
            {
                bearerOptions.RequireHttpsMetadata = false;
                bearerOptions.SaveToken = true;
                bearerOptions.TokenValidationParameters = new TokenValidationParameters()
                {
                    ValidateIssuerSigningKey = true,
                    ValidateIssuer = false,
                    ValidateAudience = false,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(settings.Secret)),
                };
            });

        builder.Services.AddAuthorizationBuilder()
            .AddPolicy("IsAdmin", p =>
                p.RequireClaim(ClaimTypes.Role, "ADMIN"));

        builder.Services.AddSingleton(settings);
    }
}