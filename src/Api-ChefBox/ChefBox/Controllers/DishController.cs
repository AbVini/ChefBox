using ChefBox.Controllers.Shared;
using ChefBox.Dtos;
using ChefBox.Services;
using ChefBox.Utils;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/dish")]
public class DishController : CustomController
{
    private readonly DishService _dishService;

    public DishController(DishService dishService)
    {
        _dishService = dishService;
    }

    [HttpGet]
    [Authorize]
    public async Task<IActionResult> GetAll()
    {
        var chefId = UserClaims.Id(User);

        if (string.IsNullOrEmpty(chefId))
        {
            return HandleUnauthorized();
        }

        var result = await _dishService.GetByChef(chefId);
        return Ok(result.Data);
    }

    [HttpGet("chef/{chefId}")]
    public async Task<IActionResult> GetByChef(string chefId)
    {
        var result = await _dishService.GetByChef(chefId);
        return Ok(result.Data);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(string id)
    {
        var result = await _dishService.GetById(id);

        if (!result.Success)
        {
            return NotFound(result.GetErroResult());
        }

        return Ok(result.Data);
    }

    [HttpPost, Authorize]
    public async Task<IActionResult> Create([FromBody] DishDto dto)
    {
        var chefId = UserClaims.Id(User);

        if (string.IsNullOrEmpty(chefId))
        {
            return HandleUnauthorized();
        }

        var result = await _dishService.Create(chefId, dto);

        if (!result.Success)
        {
            return BadRequest(result.GetErroResult());
        }

        return CreatedAtAction(nameof(GetById), new { id = result.Data!.Id }, result.Data);
    }

    [HttpPut("{id}"), Authorize]
    public async Task<IActionResult> Update(string id, [FromBody] DishUpdateDto dto)
    {
        var chefId = UserClaims.Id(User);

        if (string.IsNullOrEmpty(chefId))
        {
            return HandleUnauthorized();
        }

        var result = await _dishService.Update(id, chefId, dto);

        if (!result.Success)
        {
            if (result.Message.Contains("not found") || result.Message.Contains("not authorized"))
            {
                return NotFound(result.GetErroResult());
            }

            return BadRequest(result.GetErroResult());
        }

        return Ok(result.Data);
    }

    [HttpDelete("{id}"), Authorize]
    public async Task<IActionResult> Delete(string id)
    {
        var chefId = UserClaims.Id(User);

        if (string.IsNullOrEmpty(chefId))
        {
            return HandleUnauthorized();
        }

        var result = await _dishService.Delete(id, chefId);

        if (!result.Success)
        {
            if (result.Message.Contains("not found") || result.Message.Contains("not authorized"))
            {
                return NotFound(result.GetErroResult());
            }

            return BadRequest(result.GetErroResult());
        }

        return NoContent();
    }

    public IActionResult HandleResponse<T>(ServiceResult<T> result)
    {
        return Ok(result.Data);
    }

    public IActionResult HandleErrorResponse<T>(ServiceResult<T> result)
    {
        return NotFound(result.GetErroResult());
    }
}