using ChefBox.Services.Auth;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(AuthService authService) : ControllerBase
{
    [HttpPost, Route("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        var result = await authService.Login(dto);
        if (result.Success)
        {
            return Ok(result.Data);
        }

        return BadRequest(result.GetErroResult());
    }
}