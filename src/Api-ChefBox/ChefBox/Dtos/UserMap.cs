using ChefBox.Models;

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

}