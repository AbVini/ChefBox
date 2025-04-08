using ChefBox.Controllers.Shared;
using ChefBox.Dtos;
using ChefBox.Models;
using ChefBox.Services;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Linq;
using ChefBox.Services.Users;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/menu")]
public class MenuController : CustomController
{
    private readonly UserService _userService;
    private readonly DishService _dishService;

    public MenuController(UserService userService, DishService dishService)
    {
        _userService = userService;
        _dishService = dishService;
    }

    [HttpGet("chef/{chefId}")]
    public async Task<IActionResult> GetChefWithMenu(string chefId)
    {
        var chefResult = _userService.Get(chefId);
        if (!chefResult.Success || chefResult.Data == null)
        {
            return NotFound(new { message = "Chef não encontrado" });
        }

        var dishesResult = await _dishService.GetByChef(chefId);
        
        var dishes = dishesResult.Data?.ToList() ?? new List<Dish>();
        
        var menuDto = new ChefMenuDto
        {
            Chef = chefResult.Data,
            Dishes = dishes,
            TotalDishes = dishes.Count
        };
        
        return Ok(menuDto);
    }
}