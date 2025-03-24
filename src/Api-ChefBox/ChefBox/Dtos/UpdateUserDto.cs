using System.ComponentModel.DataAnnotations;

namespace ChefBox.Dtos;

public class UpdateUserDto
{
    [MinLength(3), MaxLength(100)] public string? Name { get; set; }
    [EmailAddress] public string? Email { get; set; }
    [MinLength(8), MaxLength(48)] public string? NewPassword { get; set; }
    public string? About { get; set; }
    public string? Address { get; set; }
}