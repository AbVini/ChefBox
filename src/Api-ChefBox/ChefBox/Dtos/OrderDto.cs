using ChefBox.Models;
using System.ComponentModel.DataAnnotations;

namespace ChefBox.Dtos;

public class CreateOrderDto
{
    [Required]
    [MinLength(1, ErrorMessage = "O pedido deve conter pelo menos um item.")]
    public List<OrderItemDto> Items { get; set; } = new List<OrderItemDto>();

}

public class UpdateOrderStatusDto
{
    [Required]
    public string OrderId { get; set; } = string.Empty;

    [Required]
    public OrderStatus NewStatus { get; set; }
}

public class OrderItemDto
{
    [Required]
    public string DishId { get; set; } = string.Empty;

    [Range(1, int.MaxValue, ErrorMessage = "A quantidade deve ser maior que zero.")]
    public int Quantity { get; set; }
}