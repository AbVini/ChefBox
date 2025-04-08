using ChefBox.Dtos;
using ChefBox.Models;

namespace ChefBox.Services.Users;

public static class CreateUserFactory
{
    public static User Handle(CreateUserDto dto, string type)
    {
        var now = DateTime.Now.ToUniversalTime();

        return new User
        {
            Name = dto.Name,
            Email = dto.Email,
            Password = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            Address = dto.Address,
            About = dto.About,
            Type = type,
            CreatedAt = now,
            UpdatedAt = now
        };
    }
}