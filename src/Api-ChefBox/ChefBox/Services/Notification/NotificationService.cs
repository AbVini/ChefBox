using ChefBox.Configurations;
using ChefBox.Hubs;
using ChefBox.Models;
using Microsoft.AspNetCore.SignalR;
using Microsoft.Extensions.Options;
using MongoDB.Bson;
using MongoDB.Driver;

namespace ChefBox.Services.Notification
{
    public class NotificationService
    {
        private readonly IMongoCollection<Notifications> _notificationsCollection;
        private readonly IMongoCollection<Order> _ordersCollection;
        private readonly IMongoCollection<User> _usersCollection;
        private readonly IMongoCollection<Dish> _dishesCollection;
        private readonly IHubContext<NotificationHub> _hubContext;
        
         public NotificationService(
            IOptions<MongoDbSettings> mongoDbSettings,
            IHubContext<NotificationHub> hubContext)
        {
            var mongoClient = new MongoClient(mongoDbSettings.Value.ConnectionString);
            var database = mongoClient.GetDatabase(mongoDbSettings.Value.DatabaseName);
            
            _notificationsCollection = database.GetCollection<Notifications>("notifications");
            _ordersCollection = database.GetCollection<Order>("orders");
            _usersCollection = database.GetCollection<User>("users");
            _dishesCollection = database.GetCollection<Dish>("dishes");
            _hubContext = hubContext;
        }
        
       
        // Notify chef about new order
        private async Task NotifyChefAboutNewOrder(Order order)
        {          
            // It is necessary provide order details in the notification?
            string message = $"Novo pedido recebido!";
            await CreateAndSendNotification(order.ChefId, message, "new_order");
        }

        // Handle order status changes and send appropriate notifications
        private async Task HandleOrderStatusChange(Order order)
        {
            switch (order.Status)
            {
                case "ACCEPTED":
                    // Notify customer that their order was accepted
                    await CreateAndSendNotification(
                        order.CustomerId, 
                        "Seu pedido foi aceito e está sendo preparado", 
                        "order_update");
                    break;
                    
                case "REJECTED":
                    break;
                    //It is necessary to notify the customer that the order was rejected??
                    
                case "DELIVERED":
                    break;
                    // Notify customer that their order was delivered
            }
        }
        
        // Creates notification for a new order and send notification to the user
        public async Task CreateAndSendNotification(string userId, string message, string type)
        {
            // Create notification record
            var notification = new Notifications
            {
                Id = ObjectId.GenerateNewId().ToString(),
                UserId = userId,
                Message = message,
                Type = type,
                IsRead = false,
                CreatedAt = DateTime.UtcNow
            };

            await _notificationsCollection.InsertOneAsync(notification);

            // Send real-time notification using SignalR
            await _hubContext.Clients.Group($"user-{userId}").SendAsync("ReceiveNotification", notification);
        }
        
        
         // Start monitoring order changes to notify (Change Stream)
        // public async Task StartOrderChangeMonitoring(CancellationToken cancellationToken)
        // {
        //     var pipeline = new EmptyPipelineDefinition<ChangeStreamDocument<Order>>()
        //         .Match(change => change.OperationType == ChangeStreamOperationType.Update || 
        //                         change.OperationType == ChangeStreamOperationType.Insert);

        //     var options = new ChangeStreamOptions
        //     {
        //         FullDocument = ChangeStreamFullDocumentOption.UpdateLookup
        //     };

        //     using var cursor = await _ordersCollection.WatchAsync(pipeline, options, cancellationToken);
            
        //     await cursor.ForEachAsync(async change =>
        //     {
        //         var order = change.FullDocument;
                
        //         if (change.OperationType == ChangeStreamOperationType.Insert)
        //         {
        //             //If the operationType is insert, then notify the chef about the new dish order
        //             await NotifyChefAboutNewOrder(order);
        //         }
        //         else if (change.OperationType == ChangeStreamOperationType.Update)
        //         {
        //             // if it is an update operation then handle the order status change
        //             await HandleOrderStatusChange(order);
        //         }
        //     }, cancellationToken);
        // }
        
    }
}