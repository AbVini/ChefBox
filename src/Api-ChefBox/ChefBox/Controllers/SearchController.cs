using ChefBox.Dtos;
using ChefBox.Services;
using ChefBox.Models.Enums;
using Microsoft.AspNetCore.Mvc;
using System.Linq;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/search")]
public class SearchController : ControllerBase
{
    private readonly SearchService _searchService;

    public SearchController(SearchService searchService)
    {
        _searchService = searchService;
    }

    [HttpGet("chefs")]
    public async Task<IActionResult> SearchChefsByName(
        [FromQuery] string? name = null, 
        [FromQuery] FoodType? foodType = null, 
        [FromQuery] string? city = null)
    {
        var result = await _searchService.SearchChefsByName(name, foodType, city);
        if (result.Data == null || !result.Data.Any())
        {
            return NotFound("Não encontramos resultados para sua busca.");
        }

        var mappedResult = result.Data.Select(user => new UserMap(user));
        return Ok(mappedResult);
    }

    [HttpGet("dishes")]
    public async Task<IActionResult> SearchDishesByName(
        [FromQuery] string? name = null, 
        [FromQuery] FoodType? foodType = null)
    {
        var result = await _searchService.SearchDishesByName(name, foodType);
        if (result.Data == null || !result.Data.Any())
        {
            return NotFound("Não encontramos resultados para sua busca.");
        }
        return Ok(result.Data);
    }
}
