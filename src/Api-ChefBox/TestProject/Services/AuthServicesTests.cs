using System.ComponentModel.DataAnnotations;
using System.IdentityModel.Tokens.Jwt;
using ChefBox.Configurations;
using ChefBox.Dtos;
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
    
    [Theory]
    [InlineData(null, false)] // Email required
    [InlineData("", false)] // Email required
    [InlineData("invalid-email", false)] // Invalid format
    [InlineData("valid@example.com", true)] // Valid
    public void Email_Validation_ShouldWorkCorrectly(string email, bool expectedIsValid)
    {
        // Arrange
        var dto = new LoginDto()
        {
            Email = email,
            Password = "ValidPassword123" // Using valid password to isolate email test
        };

        var context = new ValidationContext(dto);
        var results = new List<ValidationResult>();

        // Act
        var isValid = Validator.TryValidateObject(dto, context, results, true);

        // Assert
        Assert.Equal(expectedIsValid, isValid);
            
        if (!expectedIsValid)
        {
            Assert.Contains(results, r => r.MemberNames.Contains(nameof(LoginDto.Email)));
        }
    }
    
    [Theory]
    [InlineData(null, false)] // Password required
    [InlineData("", false)] // Password required
    [InlineData("short", false)] // Too short (min 8)
    [InlineData("thispasswordistoolongbecauseitsexceedsthemaximumallowedlengthof48characters", false)] // Too long (max 48)
    [InlineData("ValidPass1", true)] // Valid length
    [InlineData("Exactly48CharsLongPasswordWhichShouldBeValid123456", true)] // Edge case
    public void Password_Validation_ShouldWorkCorrectly(string password, bool expectedIsValid)
    {
        // Arrange
        var dto = new LoginDto
        {
            Email = "valid@example.com", // Using valid email to isolate password test
            Password = password
        };

        var context = new ValidationContext(dto);
        var results = new List<ValidationResult>();

        // Act
        var isValid = Validator.TryValidateObject(dto, context, results, true);

        // Assert
        Assert.Equal(expectedIsValid, isValid);
            
        if (!expectedIsValid)
        {
            Assert.Contains(results, r => r.MemberNames.Contains(nameof(LoginDto.Password)));
        }
    }
    
    [Fact]
    public void Valid_LoginDto_ShouldPassAllValidations()
    {
        // Arrange
        var dto = new LoginDto
        {
            Email = "user@example.com",
            Password = "SecurePassword123"
        };

        var context = new ValidationContext(dto);
        var results = new List<ValidationResult>();

        // Act
        var isValid = Validator.TryValidateObject(dto, context, results, true);

        // Assert
        Assert.True(isValid);
        Assert.Empty(results);
    }
    
    [Fact]
    public void Invalid_LoginDto_ShouldFailWithMultipleErrors()
    {
        // Arrange
        var dto = new LoginDto
        {
            Email = "invalid-email",
            Password = "short"
        };

        var context = new ValidationContext(dto);
        var results = new List<ValidationResult>();

        // Act
        var isValid = Validator.TryValidateObject(dto, context, results, true);

        // Assert
        Assert.False(isValid);
        Assert.Equal(2, results.Count);
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(LoginDto.Email)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(LoginDto.Password)));
    }
}