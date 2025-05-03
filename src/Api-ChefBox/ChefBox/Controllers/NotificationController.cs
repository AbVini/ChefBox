using ChefBox.Configurations;
using ChefBox.Controllers.Shared;
using ChefBox.Dtos;
using ChefBox.Models;
using ChefBox.Models.Enums;
using ChefBox.Services;
using ChefBox.Utils;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using MongoDB.Driver;
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/notification")]
public class NotificationController : CustomController
{
    private readonly NotificationService _notificationService;
    private readonly IMongoCollection<Order> _ordersCollection;
    
    public NotificationController(
        NotificationService notificationService,
        IOptions<MongoDbSettings> mongoDbSettings)
    {
        _notificationService = notificationService;
        
        // Initialize the Orders collection while we dont have a service for it
        var mongoClient = new MongoClient(mongoDbSettings.Value.ConnectionString);
        var database = mongoClient.GetDatabase(mongoDbSettings.Value.DatabaseName);
        
        _ordersCollection = database.GetCollection<Order>("Order");
    }
    
    [HttpGet]
    public async Task<IActionResult> Get([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
    {
        var userId = UserClaims.Id(User);
        var result = await _notificationService.GetUserNotifications(userId, page, pageSize);
        return Ok(result.Data);
    }
    
    [HttpGet("unread")]
    public async Task<IActionResult> GetUnreadNotifications([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
    {
        
        Console.WriteLine($"Controller: Recebidos page={page}, pageSize={pageSize}");
        var userId = UserClaims.Id(User);
        var result = await _notificationService.GetUnreadNotifications(userId, page, pageSize);
        
        var resultJson = System.Text.Json.JsonSerializer.Serialize(result.Data);
        Console.WriteLine($"Controller: Result: {resultJson}");
        
        if (!result.Success)
        {
            return BadRequest(result.Message);
        }
        
        return Ok(new {
            data = result.Data,
            totalRecords = result.TotalRecords
            });
    }
    
    [HttpGet("unread-count")]
    public async Task<IActionResult> GetUnreadCount()
    {
        var userId = UserClaims.Id(User);
        var result = await _notificationService.GetUnreadNotificationsCount(userId);
        
        if (!result.Success)
        {
            return BadRequest(result.Message);
        }
        
        return Ok(result.Data);
    }
    
    // Manual notification sender (testing purposes)
    [HttpPost("send")]
    public async Task<ActionResult> SendManualNotification([FromBody] ManualNotificationDto request)
    {
        await _notificationService.CreateAndSendNotification(
            request.UserId,
            request.Message,
            request.Type
        );
        
        return Ok();
    }
    
    [HttpPost("test-order")]
    public async Task<IActionResult> CreateTestOrder(CancellationToken cancellationToken)
    {
        try
        {
            // Generate fake order data
            var order = new Order
            {
                CustomerId = "507f1f77bcf86cd799439011",
                ChefId = "507f1f77bcf86cd799439022",     
                Items = new List<OrderItem>
                {
                    new OrderItem { DishId = "507f1f77bcf86cd799439033", Quantity = 2 },
                    new OrderItem { DishId = "507f1f77bcf86cd799439044", Quantity = 1 }
                },
                TotalPrice = 29.99m,
                Status = OrderStatus.PENDING,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            // Use the Order collection initialized in the constructor
            await _ordersCollection.InsertOneAsync(order, null, cancellationToken);
                
            return Ok(new { 
                message = "Test order created successfully", 
                orderId = order.Id,
                orderDetails = order
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, $"An error occurred while creating the test order: {ex.Message}");
        }
    }
}