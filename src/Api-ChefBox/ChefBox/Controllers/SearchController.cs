using ChefBox.Services;
using Microsoft.AspNetCore.Mvc;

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
    public async Task<IActionResult> SearchChefsByName([FromQuery] string name)
    {
        var result = await _searchService.SearchChefsByName(name);
        if (result.Data == null || !result.Data.Any())
        {
            return NotFound("Não foram encontrados chefs com o nome fornecido.");
        }
        return Ok(result.Data);
    }

    [HttpGet("dishes")]
    public async Task<IActionResult> SearchDishesByName([FromQuery] string name)
    {
        var result = await _searchService.SearchDishesByName(name);
        if (result.Data == null || !result.Data.Any())
        {
            return NotFound("Não foram encontrados pratos com o nome fornecido.");
        }
        return Ok(result.Data);
    }
}
