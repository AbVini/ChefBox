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
    public IActionResult GetAll()
    {
        var result = userService.GetAll();
        return Ok(result.Data);
    }

    [HttpGet, Route("{id}")]
    public IActionResult Get(string id)
    {
        return Ok(userService.Get(id).Data);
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
        var result = userService.Delete(id);

        if (result.Success)
        {
            return Ok(result.Data);
        }

        return BadRequest(result.GetErroResult());
    }
}