using ChefBox.Dtos;
using ChefBox.Services;
using ChefBox.Utils;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/SpecialOffer")]
public class SpecialOfferController : ControllerBase
{
    private readonly SpecialOfferService _specialOfferService;

    public SpecialOfferController(SpecialOfferService specialOfferService)
    {
        _specialOfferService = specialOfferService;
    }


    /// <summary>
    /// Obter uma promoção específica pelo ID.
    /// </summary>
    [HttpGet("{specialOfferId}")]
    public async Task<IActionResult> GetSpecialOffer(string specialOfferId)
    {
        var result = await _specialOfferService.GetSpecialOffer(specialOfferId);

        if (!result.Success)
            return NotFound(result.Message);

        return Ok(result.Data);
    }

    /// <summary>
    /// Obter todas as promoções ativas.
    /// param name="pageNumber">Número da página para paginação.</param>
    /// param name="pageSize">Tamanho da página para paginação.</param>
    /// </summary>
    [HttpGet("all")]
    public async Task<IActionResult> GetAllSpecialOffers(int pageNumber = 1, int pageSize = 10)
    {
        var result = await _specialOfferService.GetAllSpecialOffers(pageNumber, pageSize);
        return Ok(result.Data);
    }


    /// <summary>
    /// Criar uma nova promoção para um prato.
    /// </summary>
    [HttpPost("{dishId}/create")]
    [Authorize(Roles = "CHEF")] 
    public async Task<IActionResult> CreateSpecialOffer(string dishId, [FromBody] SpecialOfferDto specialOfferDto)
    {
        var chefId = UserClaims.Id(User);
        if (chefId == null)
            return Unauthorized("Usuário não autenticado.");

        var result = await _specialOfferService.CreateSpecialOffer(dishId, chefId, specialOfferDto);

        if (!result.Success)
            return BadRequest(result.Message);

        return Ok(result.Data);
    }

    /// <summary>
    /// Atualizar uma promoção existente.
    /// </summary>
    [HttpPut("{specialOfferId}/update")]
    [Authorize(Roles = "CHEF")] 
    public async Task<IActionResult> UpdateSpecialOffer(string specialOfferId, [FromBody] SpecialOfferUpdateDto specialOfferDto)
    {
        var chefId = UserClaims.Id(User);
        if (chefId == null)
            return Unauthorized("Usuário não autenticado.");

        var result = await _specialOfferService.UpdateSpecialOffer(chefId, specialOfferId, specialOfferDto);

        if (!result.Success)
            return BadRequest(result.Message);

        return Ok(result.Data);
    }

    /// <summary>
    /// Excluir uma promoção existente.
    /// </summary>
    [HttpDelete("{specialOfferId}/delete")]
    [Authorize(Roles = "CHEF")] // Apenas chefs podem excluir promoções
    public async Task<IActionResult> DeleteSpecialOffer(string specialOfferId)
    {
        var chefId = UserClaims.Id(User);
        if (chefId == null)
            return Unauthorized("Usuário não autenticado.");

        var result = await _specialOfferService.DeleteSpecialOffer(chefId, specialOfferId);

        if (!result.Success)
            return BadRequest(result.Message);

        return Ok(result.Data);
    }
}
