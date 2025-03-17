using ChefBox.Dtos;
using ChefBox.Models;
using ChefBox.Services;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/user")]
public class UserController(UserService userService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        return Ok(await userService.GetAll());
    }
    
    [HttpGet, Route("/{id}")]
    public async Task<IActionResult> Get(string id)
    {
        return Ok(await userService.Get(id));
    }
    
    [HttpPost]
    public async Task<IActionResult> Create(UserDto dto)
    {
        return Ok(await userService.Create(dto));
    }
}
