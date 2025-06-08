using ChefBox.Dtos;
using ChefBox.Models;
using ChefBox.Models.Enums;
using ChefBox.Services;
using ChefBox.Utils;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers
{
    [ApiController]
    [Route("api/order")]
    [Authorize]
    public class OrderController : ControllerBase
    {
        private readonly OrderService _orderService;

        public OrderController(OrderService orderService)
        {
            _orderService = orderService;
        }

        [HttpGet("orderHistory")]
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

        [HttpGet("chef/reviews/{chefId}")]
        public async Task<IActionResult> GetReviewsByChef([FromRoute] string chefId)
        {
            if (string.IsNullOrEmpty(chefId))
                return BadRequest("Usuário não pode ser nulo ou vazio.");

            var result = await _orderService.GetReviewsByChef(chefId);
            if (!result.Success)
                return NotFound(result.Message);

            return Ok(result.Data);
        }

        /// <summary>
        /// Cria um novo pedido.
        /// </summary>
        [HttpPost]
        public async Task<IActionResult> CreateOrder([FromBody] CreateOrderDto createOrderDto)
        {
            var customerId = UserClaims.Id(User);

            var result = await _orderService.CreateOrder(createOrderDto, customerId);
            if (!result.Success)
                return BadRequest(result.Message);

            return Ok(result.Data);
        }

        /// <summary>
        /// Retorna um pedido específico pelo ID.
        /// </summary>
        [HttpGet("{orderId}")]
        public async Task<IActionResult> GetOrderById([FromRoute] string orderId)
        {
            var result = await _orderService.GetOrderById(orderId);
            if (!result.Success)
                return NotFound(result.Message);

            return Ok(result.Data);
        }

        /// <summary>
        /// Atualiza os itens de um pedido.
        /// </summary>
        [HttpPut("{orderId}/items")]
        public async Task<IActionResult> UpdateOrderItems([FromRoute] string orderId, [FromBody] List<OrderItemDto> updatedItems)
        {
            var result = await _orderService.UpdateOrderItems(orderId, updatedItems);
            if (!result.Success)
                return BadRequest(result.Message);

            return Ok(result.Data);
        }

        /// <summary>
        /// Remove um item de um pedido.
        /// </summary>
        [HttpDelete("{orderId}/items/{dishId}")]
        public async Task<IActionResult> RemoveItemFromOrder([FromRoute] string orderId, [FromRoute] string dishId)
        {
            var result = await _orderService.RemoveItemFromOrder(orderId, dishId);
            if (!result.Success)
                return BadRequest(result.Message);

            return Ok(result.Data);
        }

        /// <summary>
        /// Atualiza o status de um pedido.
        /// </summary>
        [HttpPut("{orderId}/status")]
        public async Task<IActionResult> UpdateOrderStatus([FromRoute] string orderId, [FromBody] OrderStatus newStatus)
        {
            var result = await _orderService.UpdateOrderStatus(orderId, newStatus);
            if (!result.Success)
                return BadRequest(result.Message);

            return Ok(result.Data);
        }

        /// <summary>
        /// Exclui um pedido pelo ID.
        /// </summary>
        [HttpDelete("{orderId}")]
        public async Task<IActionResult> DeleteOrder([FromRoute] string orderId)
        {
            var result = await _orderService.DeleteOrder(orderId);
            if (!result.Success)
                return NotFound(result.Message);

            return Ok(new { Success = true });
        }

        /// <summary>
        /// Retorna todos os pedidos baseado no role do usuário.
        /// CUSTOMER: retorna pedidos onde customerId = userId
        /// CHEF: retorna pedidos onde chefId = userId
        /// </summary>
        [HttpGet]
        public async Task<IActionResult> GetAllOrders([FromQuery] OrderStatus? status)
        {
            var userId = UserClaims.Id(User);
            var userRole = UserClaims.Role(User);

            if (string.IsNullOrEmpty(userId))
                return Unauthorized("Usuário não autenticado.");

            ServiceResult<List<Order>> result;

            if (userRole == "CHEF")
            {
                // Para CHEF: buscar pedidos onde chefId = userId
                result = await _orderService.GetOrdersByChef(userId, status);
                if (!result.Success)
                    return NotFound(result.Message);

                return Ok(result.Data);
            }
            else if (userRole == "CUSTOMER")
            {
                // Para CUSTOMER: buscar pedidos onde customerId = userId
                var customerOrdersResult = await _orderService.GetAllOrders(userId, status);
                if (!customerOrdersResult.Success)
                    return NotFound(customerOrdersResult.Message);

                return Ok(customerOrdersResult.Data);
            }
            else
            {
                return BadRequest("Role de usuário não reconhecido.");
            }
        }
    }
}