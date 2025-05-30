using ChefBox.Models;
using ChefBox.Models.Enums; 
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

    public string DishName { get; set; } = string.Empty;
}

public class OrderDto
{
    public required string Id { get; set; }
    public required string CustomerId { get; set; }
    public required string ChefId { get; set; }
    public List<OrderItemDto> Items { get; set; }
    public decimal TotalPrice { get; set; }
    public OrderStatus Status { get; set; } // Uso corrigido
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

public class CustomerOrderDto
{
    public required string Id { get; set; }
    public required int OrderNumber { get; set; }
    public required string ChefId { get; set; }
    public required string ChefName { get; set; }
    public required string ChefInitials { get; set; }
    public required string CustomerName { get; set; }
    public List<OrderItemDto> Items { get; set; } = new List<OrderItemDto>();
    public decimal TotalPrice { get; set; }
    public OrderStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}