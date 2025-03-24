using ChefBox.Controllers.Shared;
using ChefBox.Dtos;
using ChefBox.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/user")]
public class UserController(UserService userService) : CustomController
{
    [HttpGet, Authorize]
    public IActionResult GetAll()
    {
        if (!IsAdmin()) return HandleUnauthorized();

        var result = userService.GetAll();
        return Ok(result.Data);
    }

    [HttpGet, Route("{id}")]
    public IActionResult Get(string id)
    {
        return DontHasAuthorization(id) ? HandleUnauthorized() : Ok(userService.Get(id).Data);
    }

    [HttpPost]
    public IActionResult Create(CreateUserDto dto)
    {
        var result = userService.Create(dto);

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
            return Ok(result.Data);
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