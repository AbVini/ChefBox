using ChefBox.Models;
using ChefBox.Utils;

namespace ChefBox.Dtos;

public class UserMap(User user)
{
    public string Id { get; set; } = user.Id;
    public string Name { get; set; } = user.Name;
    public string Email { get; set; } = user.Email;
    public string Type { get; set; } = user.Type;
    public string? FoodType { get; set; } = user.FoodType?.ToString();
    public string Address { get; set; } = user.Address;
    public string City { get; set; } = user.City;
    public string About { get; set; } = user.About;
    public string Initials { get; set; } = !string.IsNullOrEmpty(user.Initials)
    ? user.Initials
    : InitialsGenerator.Generate(user.Name);

}