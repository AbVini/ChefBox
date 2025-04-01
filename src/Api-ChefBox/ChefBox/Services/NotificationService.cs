using ChefBox.Configurations;
using ChefBox.Hubs;
using ChefBox.Models;
using Microsoft.AspNetCore.SignalR;
using Microsoft.Extensions.Options;
using MongoDB.Bson;
using MongoDB.Driver;

namespace ChefBox.Services
{
    public class NotificationService
    {
        private readonly IMongoCollection<Notification> _notificationsCollection;
        private readonly IMongoCollection<Order> _ordersCollection;
        private readonly IMongoCollection<User> _usersCollection;
        private readonly IMongoCollection<Dish> _dishesCollection;
        private readonly IHubContext<NotificationHub> _hubContext;
        private readonly IMongoClient _mongoClient;
        private readonly IOptions<MongoDbSettings> _mongoDbSettings;
        
        public NotificationService(
            IOptions<MongoDbSettings> mongoDbSettings,
            IHubContext<NotificationHub> hubContext)
        {
            _mongoDbSettings = mongoDbSettings;
            _mongoClient = new MongoClient(mongoDbSettings.Value.ConnectionString);
            var database = _mongoClient.GetDatabase(mongoDbSettings.Value.DatabaseName);
            
            _notificationsCollection = database.GetCollection<Notification>("Notification");
            _ordersCollection = database.GetCollection<Order>("Order");
            _usersCollection = database.GetCollection<User>("User");
            _dishesCollection = database.GetCollection<Dish>("Dish");
            _hubContext = hubContext;
        }
       
        // Notify chef about new order - Chef notification
        private async Task NotifyChefAboutNewOrder(Order order)
        {          
            // It is necessary provide order details in the notification?
            string message = $"Novo pedido recebido!";
            await CreateAndSendNotification(order.ChefId, message, "NEW_ORDER");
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
                    
                case "OUT_FOR_DELIVERY":
                     await CreateAndSendNotification(
                        order.CustomerId, 
                        "Seu pedido saiu para a entrega. Aguarde!", 
                        "order_update");
                    break;
                    
                case "DELIVERED":
                    await CreateAndSendNotification(
                        order.CustomerId, 
                        "Entrega realizada! Não se esqueça de avaliar o pedido!", 
                        "order_update");
                    
                    await CreateAndSendNotification(
                        order.ChefId, 
                        "Pedido entregue com sucesso!", 
                        "order_update");
                    break;
                    
            }
        }
        
        // Creates notification for a new order and send notification to the user
        public async Task CreateAndSendNotification(string userId, string message, string type)
        {
            // Create notification record
            var notification = new Notification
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
        
        // Get unread notifications for a user
        public async Task<ServiceResult<IEnumerable<Notification>>> GetUnreadNotifications(string userId)
        {
            var unread = Builders<Notification>.Filter.And(
                Builders<Notification>.Filter.Eq(n => n.UserId, userId),
                Builders<Notification>.Filter.Eq(n => n.IsRead, false)
            );
            
            var unreadNotifications = await _notificationsCollection.Find(unread)
                .SortByDescending(n => n.CreatedAt)
                .ToListAsync();
            
            return new ServiceResult<IEnumerable<Notification>>(unreadNotifications);
        }

        // Get all notifications for a user (with pagination)
        public async Task<ServiceResult<IEnumerable<Notification>>> GetUserNotifications(
            string userId, 
            int skip = 0, 
            int limit = 20)
        {
            var filter = Builders<Notification>.Filter.Eq(n => n.UserId, userId);
            var userNotifications = await _notificationsCollection.Find(filter)
                .SortByDescending(n => n.CreatedAt)
                .Skip(skip)
                .Limit(limit)
                .ToListAsync();
            
            return new ServiceResult<IEnumerable<Notification>>(userNotifications);
        }    
        
        //  Start monitoring order changes to notify (Change Stream)
        public async Task StartOrderChangeMonitoring(CancellationToken cancellationToken)
        {
            var database = _mongoClient.GetDatabase(_mongoDbSettings.Value.DatabaseName);
            var collectionExists = await CollectionExistsAsync(database, "Order");

            if (!collectionExists)
            {
                await database.CreateCollectionAsync("Order");
                Console.WriteLine("Coleção 'Order' foi criada pelo NotificationService.");
            }

            var pipeline = new EmptyPipelineDefinition<ChangeStreamDocument<Order>>()
                .Match(change => change.OperationType == ChangeStreamOperationType.Update || 
                                change.OperationType == ChangeStreamOperationType.Insert);

            var options = new ChangeStreamOptions
            {
                FullDocument = ChangeStreamFullDocumentOption.UpdateLookup
            };

            using var cursor = await _ordersCollection.WatchAsync(pipeline, options, cancellationToken);
            
            await cursor.ForEachAsync(async change =>
            {
                var order = change.FullDocument;
                
                if (change.OperationType == ChangeStreamOperationType.Insert)
                {
                    //If the operationType is insert, then notify the chef about the new dish order
                    await NotifyChefAboutNewOrder(order);
                }
                else if (change.OperationType == ChangeStreamOperationType.Update)
                {
                    // if it is an update operation then handle the order status change
                    await HandleOrderStatusChange(order);
                }
            }, cancellationToken);
        }

        private async Task<bool> CollectionExistsAsync(IMongoDatabase database, string collectionName)
        {
            using (var cursor = await database.ListCollectionNamesAsync())
            {
                while (await cursor.MoveNextAsync())
                {
                    if (cursor.Current.Contains(collectionName))
                    {
                        return true;
                    }
                }
            }
            return false;
        }
    }
}