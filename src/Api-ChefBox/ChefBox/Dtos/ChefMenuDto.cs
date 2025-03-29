using ChefBox.Models;

namespace ChefBox.Dtos;

public class ChefMenuDto
{
    public UserMap Chef { get; set; } = null!;
    public List<Dish> Dishes { get; set; } = new();
    public int TotalDishes { get; set; } = 0;
}