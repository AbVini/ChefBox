using ChefBox.Controllers.Shared;
using ChefBox.Dtos;
using ChefBox.Services;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/notification")]
public class NotificationController(NotificationService notificationService) : CustomController
{
    
    [HttpGet, Route("{id}")]
    public async Task<IActionResult> Get(string id, [FromQuery] int page = 0, [FromQuery] int pageSize = 20)
    {
        var result = await notificationService.GetUserNotifications(id, page, pageSize);
        return Ok(result.Data);
    }
    
    // Manual notification sender (testing purposes)
    [HttpPost("send")]
    public async Task<ActionResult> SendManualNotification([FromBody] ManualNotificationDto request)
    {
        await notificationService.CreateAndSendNotification(
            request.UserId,
            request.Message,
            request.Type
        );
        
        return Ok();
    }
}