using ChefBox.Models;
using ChefBox.Services;
using ChefBox.Utils;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers
{
    [ApiController]
    [Route("api/order")]
    public class OrderController : ControllerBase
    {
        private readonly OrderService _orderService;

        public OrderController(OrderService orderService)
        {
            _orderService = orderService;
        }

        [HttpGet("orderHistory")]
        [Authorize]
        public async Task<IActionResult> GetOrderHistory()
        {
            var customerId = UserClaims.Id(User);
            if (string.IsNullOrEmpty(customerId))
                return Unauthorized("Usuário não autenticado.");

            var result = await _orderService.GetOrderHistory(customerId);

            if (!result.Success)
                return NotFound(result.Message);

            return Ok(result.Data);
        }


        [HttpPost("{orderId}/review")]
        [Authorize]
        public async Task<IActionResult> AddReview(string orderId, [FromBody] Review review)
        {
            var customerId = UserClaims.Id(User);
            if (string.IsNullOrEmpty(customerId))
                return Unauthorized("Usuário não autenticado.");

            var result = await _orderService.AddReview(orderId, customerId, review);
            if (!result.Success)
                return BadRequest(result.Message);

            return Ok(result.Data);
        }

    }
}
