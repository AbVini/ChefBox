using ChefBox.Dtos;
using ChefBox.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using System.Linq;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/dish")]
public class DishController(DishService dishService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await dishService.GetAll();
        return Ok(result.Data);
    }
    
    [HttpGet("chef/{chefId}")]
    public async Task<IActionResult> GetByChef(string chefId)
    {
        var result = await dishService.GetByChef(chefId);
        return Ok(result.Data);
    }
    
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(string id)
    {
        var result = await dishService.GetById(id);
        
        if (!result.Success)
        {
            return NotFound(result.GetErroResult());
        }
        
        return Ok(result.Data);
    }
    
    [HttpPost, Authorize]
    public async Task<IActionResult> Create([FromBody] DishDto dto)
    {
        var chefId = User.FindFirst("id")?.Value;
        
        if (string.IsNullOrEmpty(chefId))
        {
            return Unauthorized();
        }
        
        var result = await dishService.Create(chefId, dto);
        
        if (!result.Success)
        {
            return BadRequest(result.GetErroResult());
        }
        
        return CreatedAtAction(nameof(GetById), new { id = result.Data!.Id }, result.Data);
    }
    
    [HttpPut("{id}"), Authorize]
    public async Task<IActionResult> Update(string id, [FromBody] DishUpdateDto dto)
    {
        var chefId = User.FindFirst("id")?.Value;
        
        if (string.IsNullOrEmpty(chefId))
        {
            return Unauthorized();
        }
        
        var result = await dishService.Update(id, chefId, dto);
        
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
        var chefId = User.FindFirst("id")?.Value;
        
        if (string.IsNullOrEmpty(chefId))
        {
            return Unauthorized();
        }
        
        var result = await dishService.Delete(id, chefId);
        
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
}