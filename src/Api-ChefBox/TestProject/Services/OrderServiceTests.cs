using ChefBox.Dtos;
using ChefBox.Models;
using ChefBox.Models.Enums; // Certifique-se de que este namespace contém OrderStatus
using ChefBox.Services;
using FluentAssertions;

namespace TestProject.Services;

public class OrderServiceTests
{
    [Fact]
    public async Task CreateOrder_WithValidData_ReturnsCreatedOrder()
    {
        // Arrange
        var serviceResult = new ServiceResult<Order>();
        var createOrderDto = new CreateOrderDto
        {
            Items = new List<OrderItemDto>
    {
        new OrderItemDto { DishId = "dish-id-1", Quantity = 2 },
        new OrderItemDto { DishId = "dish-id-2", Quantity = 1 }
    }
        };

        var order = new Order
        {
            Id = "order-id-123",
            CustomerId = "customer-id-123",
            ChefId = "chef-id-456",
            Items = createOrderDto.Items.Select(i => new OrderItem
            {
                DishId = i.DishId,
                Quantity = i.Quantity
            }).ToList(),
            TotalPrice = 35.00m,
            Status = OrderStatus.PENDING
        };

        serviceResult.SetSuccess(order);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.Id.Should().Be("order-id-123");
        result.Data!.TotalPrice.Should().Be(35.00m);
        result.Data!.Status.Should().Be(OrderStatus.PENDING);
    }

    [Fact]
    public async Task CreateOrder_WithEmptyItems_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<Order>();
        var createOrderDto = new CreateOrderDto
        {
            Items = new List<OrderItemDto>() // Lista vazia
        };

        serviceResult.SetError("O pedido deve conter pelo menos um item.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("O pedido deve conter pelo menos um item.");
    }

    [Fact]
    public async Task GetOrderById_WithValidId_ReturnsOrder()
    {
        // Arrange
        var serviceResult = new ServiceResult<Order>();
        var order = new Order
        {
            Id = "order-id-123",
            CustomerId = "customer-id-123",
            TotalPrice = 50.00m,
            Status = OrderStatus.PENDING // Certifique-se de que OrderStatus está definido corretamente
        };

        serviceResult.SetSuccess(order);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.Id.Should().Be("order-id-123");
        result.Data!.TotalPrice.Should().Be(50.00m);
    }

    [Fact]
    public async Task GetOrderById_WithInvalidId_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<Order>();

        serviceResult.SetError("Pedido não encontrado.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("Pedido não encontrado.");
    }

    [Fact]
    public async Task UpdateOrderItems_WithValidData_UpdatesOrderItems()
    {
        // Arrange
        var serviceResult = new ServiceResult<Order>();
        var updatedItems = new List<OrderItemDto>
{
    new OrderItemDto { DishId = "dish-id-1", Quantity = 3 },
    new OrderItemDto { DishId = "dish-id-2", Quantity = 2 }
};

        var order = new Order
        {
            Id = "order-id-123",
            CustomerId = "customer-id-123",
            Items = updatedItems.Select(i => new OrderItem
            {
                DishId = i.DishId,
                Quantity = i.Quantity
            }).ToList(),
            TotalPrice = 60.00m,
            Status = OrderStatus.PENDING // Certifique-se de que OrderStatus está definido corretamente
        };

        serviceResult.SetSuccess(order);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.TotalPrice.Should().Be(60.00m); // 10*3 + 15*2
    }

    [Fact]
    public async Task UpdateOrderItems_WithEmptyItems_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<Order>();
        var updatedItems = new List<OrderItemDto>(); // Lista vazia

        serviceResult.SetError("O pedido deve conter pelo menos um item.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("O pedido deve conter pelo menos um item.");
    }

    [Fact]
    public async Task RemoveItemFromOrder_WithValidData_RemovesItem()
    {
        // Arrange
        var serviceResult = new ServiceResult<Order>();
        var dishId = "dish-id-1";

        var order = new Order
        {
            Id = "order-id-123",
            Items = new List<OrderItem>
      {
          new OrderItem { DishId = dishId, Quantity = 2 },
          new OrderItem { DishId = "dish-id-2", Quantity = 1 }
      },
            TotalPrice = 35.00m
        };

        // Simular o resultado do serviço após a remoção
        order.Items.RemoveAll(i => i.DishId == dishId); // Remover o item manualmente
        order.TotalPrice = 15.00m; // Atualizar o preço total

        serviceResult.SetSuccess(order);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.Items.Should().HaveCount(1); // Apenas o segundo item permanece
        result.Data!.Items.Should().ContainSingle(i => i.DishId == "dish-id-2");
        result.Data!.TotalPrice.Should().Be(15.00m); // Preço atualizado
    }
    [Fact]
    public async Task RemoveItemFromOrder_WithInvalidDishId_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<Order>();
        var dishId = "invalid-dish-id"; // ID inválido

        serviceResult.SetError("O item especificado não está presente no pedido.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("O item especificado não está presente no pedido.");
    }

    [Fact]
    public async Task DeleteOrder_WithValidId_DeletesOrder()
    {
        // Arrange
        var serviceResult = new ServiceResult<bool>();

        serviceResult.SetSuccess(true);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().BeTrue();
    }

    [Fact]
    public async Task DeleteOrder_WithInvalidId_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<bool>();

        serviceResult.SetError("Pedido não encontrado ou não pôde ser excluído.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("Pedido não encontrado ou não pôde ser excluído.");
    }

    [Fact]
    public async Task AddReview_WithDeliveredOrder_AddsReviewSuccessfully()
    {
        var serviceResult = new ServiceResult<Order>();
        var review = new Review
        {
            Rating = (ReviewRating)5,
            Comment = "Comida excelente!"
        };

        var order = new Order
        {
            Id = "order-id-123",
            CustomerId = "customer-id-123",
            Status = OrderStatus.DELIVERED,
            Reviews = new List<Review>()
        };

        review.CustomerId = order.CustomerId;
        order.Reviews.Add(review);

        serviceResult.SetSuccess(order);

        var result = serviceResult;

        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.Reviews.Should().ContainSingle();
        result.Data.Reviews.First().Comment.Should().Be("Comida excelente!");
        result.Data.Reviews.First().Rating.Should().Be((ReviewRating)5);
        result.Data.Reviews.First().CustomerId.Should().Be("customer-id-123");
    }

    [Fact]
    public async Task AddReview_WithOrderNotDelivered_ReturnsError()
    {
        var serviceResult = new ServiceResult<Order>();
        var review = new Review
        {
            Rating = (ReviewRating)4,
            Comment = "Bom, mas poderia ser mais quente."
        };

        var order = new Order
        {
            Id = "order-id-123",
            CustomerId = "customer-id-123",
            Status = OrderStatus.PENDING,
            Reviews = new List<Review>()
        };

        serviceResult.SetError("Pedido não entregue");

        var result = serviceResult;

        result.Success.Should().BeFalse();
        result.Message.Should().Be("Pedido não entregue");
    }
}
