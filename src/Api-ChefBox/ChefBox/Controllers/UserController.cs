using ChefBox.Dtos;
using ChefBox.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/user")]
public class UserController(UserService userService) : ControllerBase
{
    [HttpGet, Authorize]
    public async Task<IActionResult> GetAll()
    {
        var result = await userService.GetAll();
        return Ok(result.Data);
    }

    [HttpGet, Route("/{id}")]
    public async Task<IActionResult> Get(string id)
    {
        return Ok(await userService.Get(id));
    }

    [HttpPost]
    public async Task<IActionResult> Create(UserDto dto)
    {
        var result = await userService.Create(dto);

        if (result.Success)
        {
            return Ok(result.Data);
        }

        return BadRequest(result.GetErroResult());
    }
}