using ChefBox.Models;
using ChefBox.Services;
using ChefBox.Utils;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers
{
    [ApiController]
    [Route("api/acceptance")]
    public class AcceptanceController : ControllerBase
    {
        private readonly AcceptanceService _acceptanceService;

        public AcceptanceController(AcceptanceService acceptanceService)
        {
            _acceptanceService = acceptanceService;
        }

        [HttpGet("pendingOrders")]
        [Authorize(Roles = "CHEF")]
        public async Task<IActionResult> GetPendingOrders()
        {
            var chefId = UserClaims.Id(User);
            if (string.IsNullOrEmpty(chefId))
                return Unauthorized("Usuário não autenticado.");

            var result = await _acceptanceService.GetPendingOrders(chefId);

            if (!result.Success)
                return NotFound(result.Message);

            return Ok(result.Data);
        }

        [HttpPost("{orderId}/acceptOrder")]
        [Authorize(Roles = "CHEF")]
        public async Task<IActionResult> AcceptOrder(string orderId, [FromBody] string status)
        {
            var chefId = UserClaims.Id(User);
            if (string.IsNullOrEmpty(chefId))
                return Unauthorized("Usuário não autenticado.");

            if (status != "ACCEPTED" && status != "REJECTED")
                return BadRequest("Status inválido. Use 'ACCEPTED' ou 'REJECTED'.");

            var result = await _acceptanceService.UpdateOrderStatus(orderId, chefId, status);

            if (!result.Success)
                return BadRequest(result.Message);

            return Ok(result.Data);
        }
    }
}
