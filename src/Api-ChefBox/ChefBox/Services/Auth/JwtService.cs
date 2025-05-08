using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using ChefBox.Configurations;
using ChefBox.Models;
using Microsoft.IdentityModel.Tokens;


namespace ChefBox.Services.Auth;

public class JwtService(JwtSettings jwtSettings)
{
    public JwtData Generate(User user)
    {
        var subject = new ClaimsIdentity([
            new Claim("id", user.Id),
            new Claim(ClaimTypes.Name, user.Name),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, user.Type),
            new Claim("address", user.Address),
            new Claim("about", user.About),
        ]);

        var expires = DateTime.UtcNow.AddHours(jwtSettings.ExpiresAt).ToUniversalTime();

        var signingCredentials = new SigningCredentials(    
            new SymmetricSecurityKey(Encoding.ASCII.GetBytes(jwtSettings.Secret)),
            SecurityAlgorithms.HmacSha256Signature
        );

        var descriptor = new SecurityTokenDescriptor()
        {
            Subject = subject,
            Expires = expires,
            SigningCredentials = signingCredentials,
        };

        var tokenHandler = new JwtSecurityTokenHandler();
        var token = tokenHandler.CreateToken(descriptor);
        var tokenString = tokenHandler.WriteToken(token);

        return new JwtData
        {
            Token = tokenString,
            ValidFrom = token.ValidFrom,
            ValidTo = token.ValidTo,
        };
    }
}