using ChefBox.Configurations;
using ChefBox.Hubs;
using ChefBox.Models;
using ChefBox.Models.Enums;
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
        private readonly DatabaseSequenceService _databaseSequenceService;

        public NotificationService(
            IOptions<MongoDbSettings> mongoDbSettings,
            IHubContext<NotificationHub> hubContext,
            DatabaseSequenceService databaseSequenceService)
        {
            _mongoDbSettings = mongoDbSettings;
            _mongoClient = new MongoClient(mongoDbSettings.Value.ConnectionString);
            var database = _mongoClient.GetDatabase(mongoDbSettings.Value.DatabaseName);

            _notificationsCollection = database.GetCollection<Notification>("Notification");
            _ordersCollection = database.GetCollection<Order>("Order");
            _usersCollection = database.GetCollection<User>("User");
            _dishesCollection = database.GetCollection<Dish>("Dish");
            _hubContext = hubContext;
            _databaseSequenceService = databaseSequenceService;
        }

        // Notify chef about new order - Chef notification
        private async Task NotifyChefAboutNewOrder(Order order)
        {
            // It is necessary provide order details in the notification?
            string message = $"Novo pedido recebido!";
            await CreateAndSendNotification(order.Id, order.ChefId, message, "NEW_ORDER");
        }

        // Handle order status changes and send appropriate notifications
        private async Task HandleOrderStatusChange(Order order)
        {
            switch (order.Status)
            {
                case OrderStatus.ACCEPTED:
                    // Notify customer that their order was accepted
                    await CreateAndSendNotification(
                        order.Id,
                        order.CustomerId,
                        "Seu pedido foi aceito e está sendo preparado",
                        "order_update");
                    break;

                case OrderStatus.REJECTED:
                    await CreateAndSendNotification(
                        order.Id,
                        order.CustomerId,
                        "Seu pedido foi rejeitado pelo chef",
                        "order_update");
                    break;
                //It is necessary to notify the customer that the order was rejected??

                case OrderStatus.OUT_FOR_DELIVERY:
                    await CreateAndSendNotification(
                       order.Id,
                       order.CustomerId,
                       "Seu pedido saiu para a entrega. Aguarde!",
                       "order_update");
                    break;

                case OrderStatus.DELIVERED:
                    await CreateAndSendNotification(
                        order.Id,
                        order.CustomerId,
                        "Entrega realizada! Não se esqueça de avaliar o pedido!",
                        "order_update");

                    await CreateAndSendNotification(
                        order.Id,
                        order.ChefId,
                        "Pedido entregue com sucesso!",
                        "order_update");
                    break;

            }
        }

        // Creates notification for a new order and send notification to the user
        public async Task CreateAndSendNotification(string orderId, string userId, string message, string type)
        {
            // Create notification record
            var notification = new Notification
            {
                Id = ObjectId.GenerateNewId().ToString(),
                UserId = userId,
                NotificationNumber = await _databaseSequenceService.GetNextOrderNumberAsync("notificationId"),
                OrderId = orderId,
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
        public async Task<PaginatedServiceResult<IEnumerable<Notification>>> GetUnreadNotifications(string userId, int page, int pageSize)
        {
            var filter = Builders<Notification>.Filter.And(
                Builders<Notification>.Filter.Eq(n => n.UserId, userId),
                Builders<Notification>.Filter.Eq(n => n.IsRead, false)
            );

            var totalRecords = await _notificationsCollection.CountDocumentsAsync(filter);

            var unreadNotifications = await _notificationsCollection.Find(filter)
                .SortByDescending(n => n.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Limit(pageSize)
                .ToListAsync();

            return new PaginatedServiceResult<IEnumerable<Notification>>(unreadNotifications, (int)totalRecords);
        }

        public async Task<ServiceResult<int>> GetUnreadNotificationsCount(string userId)
        {
            var filter = Builders<Notification>.Filter.And(
                Builders<Notification>.Filter.Eq(n => n.UserId, userId),
                Builders<Notification>.Filter.Eq(n => n.IsRead, false)
            );

            var count = await _notificationsCollection.CountDocumentsAsync(filter);

            return new ServiceResult<int>((int)count);
        }

        // Get all notifications for a user (with pagination)
        public async Task<PaginatedServiceResult<IEnumerable<Notification>>> GetUserNotifications(
            string userId,
            int page,
            int pageSize)
        {
            var filter = Builders<Notification>.Filter.Eq(n => n.UserId, userId);

            var totalRecords = await _notificationsCollection.CountDocumentsAsync(filter);
            var sort = Builders<Notification>.Sort
                .Ascending(n => n.IsRead)
                .Descending(n => n.CreatedAt);

            var userNotifications = await _notificationsCollection.Find(filter)
                .Sort(sort)
                .Skip((page - 1) * pageSize)
                .Limit(pageSize)
                .ToListAsync();

            return new PaginatedServiceResult<IEnumerable<Notification>>(userNotifications, (int)totalRecords);
        }

        // Mark a single notification as read
        public async Task<ServiceResult<bool>> MarkNotificationAsRead(string notificationId, string userId)
        {
            try
            {
                var filter = Builders<Notification>.Filter.And(
                    Builders<Notification>.Filter.Eq(n => n.Id, notificationId),
                    Builders<Notification>.Filter.Eq(n => n.UserId, userId)
                );

                var update = Builders<Notification>.Update
                    .Set(n => n.IsRead, true);

                var result = await _notificationsCollection.UpdateOneAsync(filter, update);

                if (result.ModifiedCount == 0)
                {
                    return new ServiceResult<bool>().SetError("Notificação não encontrada ou você não tem permissão para marcá-la como lida.");
                }

                // Notificar os clientes conectados sobre a mudança
                var notification = await _notificationsCollection.Find(filter).FirstOrDefaultAsync();
                if (notification != null)
                {
                    await _hubContext.Clients.Group($"user-{userId}").SendAsync("NotificationRead", notification.Id);
                }

                var serviceResult = new ServiceResult<bool>();
                serviceResult.SetSuccess(true);
                serviceResult.Message = "Notificação marcada como lida com sucesso.";
                return serviceResult;
            }
            catch (Exception ex)
            {
                return new ServiceResult<bool>().SetError($"Erro ao marcar notificação como lida: {ex.Message}");
            }
        }

        // Mark all notifications as read
        public async Task<ServiceResult<int>> MarkAllNotificationsAsRead(string userId)
        {
            try
            {
                var filter = Builders<Notification>.Filter.And(
                    Builders<Notification>.Filter.Eq(n => n.UserId, userId),
                    Builders<Notification>.Filter.Eq(n => n.IsRead, false)
                );

                var update = Builders<Notification>.Update
                    .Set(n => n.IsRead, true);

                var result = await _notificationsCollection.UpdateManyAsync(filter, update);

                // Notificar os clientes conectados sobre todas as mudanças
                if (result.ModifiedCount > 0)
                {
                    await _hubContext.Clients.Group($"user-{userId}").SendAsync("AllNotificationsRead");
                }

                var serviceResult = new ServiceResult<int>();
                serviceResult.SetSuccess((int)result.ModifiedCount);
                serviceResult.Message = $"{result.ModifiedCount} notificações foram marcadas como lidas.";
                return serviceResult;
            }
            catch (Exception ex)
            {
                return new ServiceResult<int>().SetError($"Erro ao marcar todas as notificações como lidas: {ex.Message}");
            }
        }

        //  Start monitoring order changes to notify (Change Stream)
        public async Task StartOrderChangeMonitoring(CancellationToken cancellationToken)
        {
            try
            {
                var database = _mongoClient.GetDatabase(_mongoDbSettings.Value.DatabaseName);
                var collectionExists = await CollectionExistsAsync(database, "Order");

                if (!collectionExists)
                {
                    await database.CreateCollectionAsync("Order");
                    Console.WriteLine("Coleção 'Order' foi criada pelo NotificationService.");
                    return;
                }

                var pipeline = new[]
                {
                    new BsonDocument("$changeStream", new BsonDocument
                    {
                        { "fullDocument", "updateLookup" }
                    }),
                    new BsonDocument("$match", new BsonDocument
                    {
                        { "operationType", new BsonDocument("$in", new BsonArray { "insert", "update", "replace" }) }
                    }),
                    new BsonDocument("$project", new BsonDocument
                    {
                        { "_id", 1 },
                        { "fullDocument", 1 },
                        { "operationType", 1 },
                        { "documentKey", 1 }
                    })
                };

                using var cursor = await _ordersCollection.AggregateAsync<ChangeStreamDocument<Order>>(
                    pipeline,
                    new AggregateOptions { AllowDiskUse = true },
                    cancellationToken);

                while (await cursor.MoveNextAsync(cancellationToken) && !cancellationToken.IsCancellationRequested)
                {
                    var batch = cursor.Current;
                    foreach (var change in batch)
                    {
                        try
                        {
                            var order = change.FullDocument;
                            if (order == null) continue;

                            if (change.OperationType == ChangeStreamOperationType.Insert)
                            {
                                await NotifyChefAboutNewOrder(order);
                            }
                            else if (change.OperationType == ChangeStreamOperationType.Update ||
                                    change.OperationType == ChangeStreamOperationType.Replace)
                            {
                                await HandleOrderStatusChange(order);
                            }
                        }
                        catch (Exception ex)
                        {
                            Console.WriteLine($"Erro ao processar mudança individual: {ex.Message}");
                        }
                    }
                }
            }
            catch (Exception ex) when (!(ex is TaskCanceledException || ex is OperationCanceledException))
            {
                Console.WriteLine($"Erro ao monitorar pedidos: {ex.Message}");

                if (!cancellationToken.IsCancellationRequested)
                {
                    await Task.Delay(TimeSpan.FromSeconds(10), cancellationToken);
                    await StartOrderChangeMonitoring(cancellationToken);
                }
            }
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