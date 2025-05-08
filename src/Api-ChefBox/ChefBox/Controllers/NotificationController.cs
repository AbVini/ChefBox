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
        return Ok(new {
            data = result.Data,
            totalRecords = result.TotalRecords
        });
    }
    
    [HttpGet("unread")]
    public async Task<IActionResult> GetUnreadNotifications([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
    {
        var userId = UserClaims.Id(User);
        var result = await _notificationService.GetUnreadNotifications(userId, page, pageSize);
        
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
    
    [HttpPut("{id}/read")]
    public async Task<IActionResult> MarkNotificationAsRead(string id)
    {
        var userId = UserClaims.Id(User);
        var result = await _notificationService.MarkNotificationAsRead(id, userId);
        
        if (!result.Success)
        {
            return BadRequest(result.GetErroResult());
        }
        
        return Ok(new { success = true, message = result.Message });
    }

    [HttpPut("mark-all-read")]
    public async Task<IActionResult> MarkAllNotificationsAsRead()
    {
        var userId = UserClaims.Id(User);
        var result = await _notificationService.MarkAllNotificationsAsRead(userId);
        
        if (!result.Success)
        {
            return BadRequest(result.GetErroResult());
        }
        
        return Ok(new { 
            success = true, 
            message = result.Message,
            count = result.Data
        });
    }
    
   
}