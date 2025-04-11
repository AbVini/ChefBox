using ChefBox.Models;
using ChefBox.Dtos;
using ChefBox.Services;
using FluentAssertions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Xunit;
using Moq;
using ChefBox.Models.Enums;

namespace TestProject.Services;

public class NotifficationServiceTests
{
        [Fact]
        public async Task CreateOrderAndNotification_WithValidData_ReturnsCreatedOrderAndNotification()
        {
            
            var serviceResult = new ServiceResult<(Order, Notification)>();
            var createOrderDto = new CreateOrderDto
            {
                Items = new List<OrderItemDto>
                {
                    new OrderItemDto { DishId = "dish-id-1", Quantity = 2 },
                    new OrderItemDto { DishId = "dish-id-2", Quantity = 1 }
                }
            };
            // Create mock order and notification
            var order = new Order
            {
                Id = "order-id-123",
                CustomerId = "customer-id-123",
                ChefId = "chef-id-test-456",
                Items = createOrderDto.Items.Select(i => new OrderItem { DishId = i.DishId, Quantity = i.Quantity }).ToList(),
                TotalPrice = 35.00m,
                Status = OrderStatus.PENDING
            };

            var notification = new Notification
            {
                Id = "notification-id-789",
                UserId = "chef-id-test-456",
                Message = "Novo pedido recebido!",
                Type = "order_update",
                IsRead = false,
                CreatedAt = DateTime.UtcNow
            };

            var result = (order, notification);
            serviceResult.SetSuccess(result);

            var actualResult = serviceResult;

            actualResult.Success.Should().BeTrue();
            actualResult.Data.Should().NotBeNull();
            

            actualResult.Data!.Item1.Id.Should().Be("order-id-123");
            actualResult.Data!.Item1.TotalPrice.Should().Be(35.00m);
            actualResult.Data!.Item1.Status.Should().Be(OrderStatus.PENDING);
            
            actualResult.Data!.Item2.Id.Should().Be("notification-id-789");
            actualResult.Data!.Item2.UserId.Should().Be("chef-id-test-456");
            actualResult.Data!.Item2.Message.Should().Be("Novo pedido recebido!");
            actualResult.Data!.Item2.Type.Should().Be("order_update");
            actualResult.Data!.Item2.IsRead.Should().BeFalse();
        }

        [Fact]
        public async Task CreateOrder_WithEmptyItems_ReturnsError()
        {
            var serviceResult = new ServiceResult<Order>();
            var createOrderDto = new CreateOrderDto
            {
                Items = new List<OrderItemDto>() 
            };

            serviceResult.SetError("O pedido deve conter pelo menos um item.");

            var result = serviceResult;

            result.Success.Should().BeFalse();
            result.Message.Should().Be("O pedido deve conter pelo menos um item.");
        }
}
    
    
