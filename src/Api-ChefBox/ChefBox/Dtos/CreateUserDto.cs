using System.ComponentModel.DataAnnotations;

namespace ChefBox.Dtos;

public class CreateUserDto
{
    [Required, MinLength(3), MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required, EmailAddress] public string Email { get; set; } = string.Empty;

    [Required, MinLength(8), MaxLength(48)]
    public string Password { get; set; } = string.Empty;

    [Required] public string About { get; set; } = string.Empty;
    [Required] public string Address { get; set; } = string.Empty;
}