using ChefBox.Controllers.Shared;
using ChefBox.Dtos;
using ChefBox.Services;
using ChefBox.Services.Auth;
using ChefBox.Services.Users;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/user")]
public class UserController(UserService userService, JwtService jwtService) : CustomController
{
    [HttpGet, Authorize(Policy = "IsAdmin")]
    public IActionResult GetAll()
    {
        var result = userService.GetAll();
        return Ok(result.Data);
    }

    [HttpGet, Route("{id}")]
    public IActionResult Get(string id)
    {
        return DontHasAuthorization(id) ? HandleUnauthorized() : Ok(userService.Get(id).Data);
    }

    [HttpPost]
    public IActionResult CreateCustomer(CreateUserDto dto)
    {
        var result = userService.Create(dto, "CUSTOMER");

        if (result is { Success: true, Data: not null })
        {
            return Ok(jwtService.Generate(result.Data));
        }

        return BadRequest(result.GetErroResult());
    }

    [HttpPost, Route("chef")]
    public IActionResult CreateChef(CreateUserDto dto)
    {
        var result = userService.Create(dto, "CHEF");

        if (result is {Success:true, Data: not null})
        {
            return Ok(jwtService.Generate(result.Data));
        }

        return BadRequest(result.GetErroResult());
    }

    [HttpPut, Route("{id}/type/{type}"), Authorize(Policy = "IsAdmin")]
    public IActionResult UpdateType(string id, string type)
    {
        var result = userService.UpdateType(id, type);

        if (result.Success)
        {
            return Ok(result.Data);
        }

        return BadRequest(result.GetErroResult());
    }

    [HttpPut, Route("{id}"), Authorize]
    public IActionResult Update(string id, UpdateUserDto dto)
    {
        if (DontHasAuthorization(id)) return HandleUnauthorized();

        var result = userService.Update(id, dto);

        if (result.Success)
        {
            return Ok(jwtService.Generate(result.Data));
        }

        return BadRequest(result.GetErroResult());
    }

    [HttpDelete, Route("{id}"), Authorize]
    public IActionResult Delete(string id)
    {
        if (DontHasAuthorization(id)) return HandleUnauthorized();

        var result = userService.Delete(id);

        if (result.Success)
        {
            return Ok(result.Data);
        }

        return BadRequest(result.GetErroResult());
    }
}