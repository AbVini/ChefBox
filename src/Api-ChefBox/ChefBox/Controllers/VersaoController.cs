using ChefBox.Models;
using ChefBox.Services;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/versao")]
public class VersaoController : ControllerBase
{
    private readonly VersaoService _versaoService;

    public VersaoController(VersaoService versaoService)
    {
        _versaoService = versaoService;
    }

    [HttpGet]
    public async Task<IActionResult> GetLatestVersao()
    {
        var versao = await _versaoService.GetLatestVersaoAsync();

        if (versao == null)
            return NotFound(new { message = "Nenhuma versão encontrada" });

        return Ok(versao);
    }
}
