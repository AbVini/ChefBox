using System.IdentityModel.Tokens.Jwt;
using ChefBox.Configurations;
using ChefBox.Models;
using ChefBox.Services.Auth;
using FluentAssertions;

namespace TestProject.Services;

public class AuthServicesTests
{
    [Fact]
    public void Should_create_a_correct_JwtToken()
    {
        var jwtService = new JwtService(new JwtSettings
        {
            Secret = "1df1a038-f110-489e-acca-6084a956eec0",
            ExpiresAt = 1
        });

        const string id = "123456-teste";
        const string name = "Carlos Teste";
        const string email = "car@linhos.com";
        const string role = "TESTE";

        var user = new User
        {
            Id = id,
            Name = name,
            Email = email,
            Type = role
        };

        var jwtData = jwtService.Generate(user);
        var handler = new JwtSecurityTokenHandler();
        var result = handler.ReadJwtToken(jwtData.Token);

        var claims = result.Claims;

        claims.First(c => c.Type == "id").Value.Should().Be(id);
        claims.First(c => c.Type == "unique_name").Value.Should().Be(name);
        claims.First(c => c.Type == "email").Value.Should().Be(email);
        claims.First(c => c.Type == "role").Value.Should().Be(role);
    }
}