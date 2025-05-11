using ChefBox.Dtos;
using ChefBox.Services;
using ChefBox.Services.Auth;
using ChefBox.Services.Users;
using ChefBox.Utils;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(AuthService authService, UserService userService) : ControllerBase
{
    [HttpPost, Route("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        var result = await authService.Login(dto, true);

        if (result.Success)
        {
            return Ok(result.Data);
        }

        return BadRequest(result.GetErroResult());
    }

    [HttpPost, Route("login/app")]
    public async Task<IActionResult> LoginApp([FromBody] LoginDto dto)
    {
        var result = await authService.Login(dto);
        if (result.Success)
        {
            return Ok(result.Data);
        }

        return BadRequest(result.GetErroResult());
    }

    [HttpGet, Route("myself"), Authorize]
    public IActionResult Get()
    {
        return Ok(userService.Get(UserClaims.Id(User)).Data);
    }
}