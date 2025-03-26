using System.Threading.Tasks;
using Microsoft.AspNetCore.SignalR;

namespace ChefBox.Hubs
{
    public class NotificationHub : Hub
    {
         public async Task JoinUserChannel(string userId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, $"user-{userId}");
        }

        public async Task LeaveUserChannel(string userId)
        {
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"user-{userId}");
        }
    }
}