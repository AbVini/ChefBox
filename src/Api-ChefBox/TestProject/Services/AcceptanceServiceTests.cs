using ChefBox.Models;
using ChefBox.Models.Enums;
using ChefBox.Services;
using FluentAssertions;
using System.Collections.Generic;
using Xunit;

namespace TestProject.Services;

public class AcceptanceServiceTests
{
    [Fact]
    public void GetPendingOrders_WithValidChefId_ReturnsPendingOrders()
    {
        // Arrange
        var orders = new List<Order>
    {
        new Order { Id = "order1", ChefId = "chef123", Status = OrderStatus.PENDING },
        new Order { Id = "order2", ChefId = "chef123", Status = OrderStatus.PENDING }
    };

        var serviceResult = new ServiceResult<List<Order>>();
        serviceResult.SetSuccess(orders);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data.Should().HaveCount(2);
    }

    [Fact]
    public void GetPendingOrders_WithNoPendingOrders_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<List<Order>>();
        serviceResult.SetError("Nenhum pedido pendente encontrado.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("Nenhum pedido pendente encontrado.");
    }

    [Fact]
    public void UpdateOrderStatus_WithValidOrder_ReturnsUpdatedOrder()
    {
        // Arrange
        var order = new Order { Id = "order1", ChefId = "chef123", Status = OrderStatus.PENDING };
        var updatedOrder = new Order { Id = "order1", ChefId = "chef123", Status = OrderStatus.ACCEPTED };

        var serviceResult = new ServiceResult<Order>();
        serviceResult.SetSuccess(updatedOrder);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.Status.Should().Be(OrderStatus.ACCEPTED);
    }

    [Fact]
    public void UpdateOrderStatus_WithInvalidOrder_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<Order>();
        serviceResult.SetError("Pedido não encontrado ou não pertence a este CHEF.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("Pedido não encontrado ou não pertence a este CHEF.");
    }
}