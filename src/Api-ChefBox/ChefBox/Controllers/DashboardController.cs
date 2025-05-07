using ChefBox.Controllers.Shared;
using ChefBox.Services;
using ChefBox.Utils;
using Microsoft.AspNetCore.Mvc;


namespace ChefBox.Controllers;

[ApiController]
[Route("api/dashboard")]
public class DashboardController : CustomController
{
    private readonly DashboardService _dashboardService;

    public DashboardController(DashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    [HttpGet("totals")]
    public async Task<IActionResult> GetDashboardTotals()
    {
        var chefId = UserClaims.Id(User);
        var result = await _dashboardService.GetDashboardTotalsAsync(chefId);
        
        if (!result.Success)
        {
            return BadRequest(result.GetErroResult());
        }
        
        return Ok(new {
            success = result.Success,
            message = result.Message,
            data = result.Data
        });
    }
    
    [HttpGet("latest-orders")]
    public async Task<IActionResult> GetOrderHistory()
    {
        var chefId = UserClaims.Id(User);
        if (string.IsNullOrEmpty(chefId))
            return Unauthorized("Usuário não autenticado.");

        var result = await _dashboardService.GetLatestPendingAndAcceptedOrders(chefId);

        if (!result.Success)
            return NotFound(result.Message);

        return Ok(result.Data);
    }
}