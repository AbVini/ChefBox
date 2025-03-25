using System.Threading;
using System.Threading.Tasks;
using ChefBox.Services;
using Microsoft.Extensions.Hosting;

namespace ChefBox.BackgroundServices
{
    public class NotificationBackgroundService : BackgroundService
    {
        private readonly NotificationService _notificationService;

        public NotificationBackgroundService(NotificationService notificationService)
        {
            _notificationService = notificationService;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            await _notificationService.StartOrderChangeMonitoring(stoppingToken);
        }
    }
}