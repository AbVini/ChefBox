using ChefBox.Dtos;
using ChefBox.Services;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers
{
    [ApiController]
    [Route("api/reviews")]
    public class OrderReviewController(OrderReviewService service) : ControllerBase
    {
        private readonly OrderReviewService _service = service;


        [HttpGet("{orderId}")]
        public async Task<IActionResult> GetReviewsByOrderId(string orderId)
        {
            var reviews = await _service.GetReviewsByOrderIdAsync(orderId);
            return Ok(reviews);
        }

        [HttpPost]
        public async Task<IActionResult> AddReview([FromBody] OrderReviewCreateDTO reviewDto)
        {
            await _service.AddReviewAsync(reviewDto);
            return CreatedAtAction(nameof(GetReviewsByOrderId), new { orderId = reviewDto.OrderId }, reviewDto);
        }

    }
}