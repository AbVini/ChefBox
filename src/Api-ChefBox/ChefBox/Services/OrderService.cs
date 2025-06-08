using ChefBox.Configurations;
using ChefBox.Dtos;
using ChefBox.Models;
using ChefBox.Models.Enums;
using Microsoft.Extensions.Options;
using MongoDB.Bson;
using MongoDB.Driver;

namespace ChefBox.Services;

public class OrderService
{
    private readonly IMongoCollection<Order> _ordersCollection;
    private readonly IMongoCollection<Dish> _dishCollection;
    private readonly IMongoCollection<User> _userCollection;
    private readonly DatabaseSequenceService _databaseSequenceService;

    public OrderService(IOptions<MongoDbSettings> settings, DatabaseSequenceService databaseSequenceService)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var db = client.GetDatabase(settings.Value.DatabaseName);
        _ordersCollection = db.GetCollection<Order>("Order");
        _dishCollection = db.GetCollection<Dish>("Dish");
        _userCollection = db.GetCollection<User>("User");
        _databaseSequenceService = databaseSequenceService;
    }

    public async Task<ServiceResult<List<Order>>> GetOrderHistory(string customerId)
    {
        var result = new ServiceResult<List<Order>>();

        var orders = await _ordersCollection
            .Find(order => order.CustomerId.ToString().Trim().Equals(customerId))
            .ToListAsync();

        if (orders == null || orders.Count == 0)
            return result.SetError("Nenhum pedido encontrado. ");

        return result.SetSuccess(orders);
    }


    public async Task<ServiceResult<Order>> AddReview(string orderId, string customerId, Review review)
    {
        if (!ObjectId.TryParse(orderId, out ObjectId parsedOrderId))
            return new ServiceResult<Order>().SetError("Formato de ID do pedido inválido");

        if (!ObjectId.TryParse(customerId, out ObjectId parsedCustomerId))
            return new ServiceResult<Order>().SetError("Formato de ID do cliente inválido");

        var order = await _ordersCollection.Find(o => o.Id.ToString() == orderId).FirstOrDefaultAsync();

        if (order == null)
            return new ServiceResult<Order>().SetError($"Pedido não encontrado");

        if (order.CustomerId != customerId)
            return new ServiceResult<Order>().SetError("Este pedido não pertence ao cliente informado");

        if (order.Status != OrderStatus.DELIVERED)
            return new ServiceResult<Order>().SetError("Pedido não entregue");

        review.CustomerId = customerId;
        order.Reviews.Add(review);

        var update = Builders<Order>.Update.Set(o => o.Reviews, order.Reviews);
        await _ordersCollection.UpdateOneAsync(o => o.Id.ToString() == orderId, update);

        return new ServiceResult<Order>(order);
    }

    public async Task<ServiceResult<List<object>>> GetReviewsByChef(string chefId)
    {
        var result = new ServiceResult<List<object>>();

        if (!ObjectId.TryParse(chefId, out _))
            return result.SetError("Invalid chef ID format");

        var orders = await _ordersCollection
            .Find(order => order.ChefId == chefId)
            .ToListAsync();

        if (orders == null || !orders.Any())
            return result.SetError("Nenhuma avaliação encontrada para este chef.");

        var allDishIds = orders
            .SelectMany(o => o.Items.Select(i => i.DishId))
            .Distinct()
            .ToList();

        var dishes = await _dishCollection
            .Find(dish => allDishIds.Contains(dish.Id))
            .ToListAsync();

        var dishDict = dishes.ToDictionary(d => d.Id, d => d.Name);

        var customerIds = orders
            .SelectMany(o => o.Reviews.Select(r => r.CustomerId))
            .Distinct()
            .ToList();

        var customers = await _userCollection
            .Find(u => customerIds.Contains(u.Id))
            .ToListAsync();

        var customerDict = customers.ToDictionary(c => c.Id, c => c.Name);

        var reviewsWithOrders = orders
            .SelectMany(order => order.Reviews.Select(review => new
            {
                Review = new
                {
                    review.CustomerId,
                    CustomerName = customerDict.ContainsKey(review.CustomerId)
                        ? customerDict[review.CustomerId]
                        : "Cliente não encontrado",
                    review.Rating,
                    review.Comment,
                    review.CreatedAt
                },
                OrderItems = order.Items.Select(item => new
                {
                    item.DishId,
                    DishName = dishDict.ContainsKey(item.DishId) ? dishDict[item.DishId] : "",
                    item.Quantity
                }).ToList()
            }))
            .ToList();

        return result.SetSuccess(reviewsWithOrders.Cast<object>().ToList());
    }


    public async Task<ServiceResult<Order>> CreateOrder(CreateOrderDto createOrderDto, string customerId)
    {
        var result = new ServiceResult<Order>();

        if (createOrderDto.Items == null || !createOrderDto.Items.Any())
            return result.SetError("O pedido deve conter pelo menos um item.");

        var dishIds = createOrderDto.Items.Select(i => i.DishId).ToList();
        var dishes = await _dishCollection.Find(d => dishIds.Contains(d.Id)).ToListAsync();

        if (dishes.Count != createOrderDto.Items.Count)
            return result.SetError("Um ou mais pratos não foram encontrados.");

        var distinctChefIds = dishes.Select(d => d.ChefId).Distinct().ToList();
        if (distinctChefIds.Count > 1)
            return result.SetError("Todos os pratos no pedido devem pertencer ao mesmo chef.");

        var chefId = distinctChefIds.First();

        var totalPrice = createOrderDto.Items.Sum(item =>
        {
            var dish = dishes.FirstOrDefault(d => d.Id == item.DishId);
            if (dish.SpecialOffer is null)
            {
                return dish != null ? dish.Price * item.Quantity : 0;
            }
            return dish != null ? dish.SpecialOffer.NewPrice * item.Quantity : 0;
        });

        var customer = await _userCollection.Find(u => u.Id == customerId).FirstOrDefaultAsync();
        if (customer == null)
            return result.SetError("Cliente não encontrado.");

        var order = new Order
        {
            CustomerId = customerId,
            CustomerName = customer.Name,
            CustomerAddress = customer.Address,
            OrderNumber = await _databaseSequenceService.GetNextOrderNumberAsync("orderId"),
            ChefId = chefId,
            Items = createOrderDto.Items.Select(i =>
            {
                var dish = dishes.FirstOrDefault(d => d.Id == i.DishId);
                return new OrderItem
                {
                    DishId = i.DishId,
                    Quantity = i.Quantity,
                    DishName = dish?.Name ?? "Prato não encontrado"
                };
            }).ToList(),
            TotalPrice = totalPrice,
            Status = OrderStatus.PENDING,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        await _ordersCollection.InsertOneAsync(order);

        return result.SetSuccess(order);
    }

    public async Task<ServiceResult<Order>> GetOrderById(string orderId)
    {
        var result = new ServiceResult<Order>();

        var order = await _ordersCollection.Find(o => o.Id == orderId).FirstOrDefaultAsync();
        if (order == null)
            return result.SetError("Pedido não encontrado.");

        return result.SetSuccess(order);
    }

    public async Task<ServiceResult<Order>> UpdateOrderItems(string orderId, List<OrderItemDto> updatedItems)
    {
        var result = new ServiceResult<Order>();

        if (updatedItems == null || !updatedItems.Any())
            return result.SetError("O pedido deve conter pelo menos um item.");

        var order = await _ordersCollection.Find(o => o.Id == orderId).FirstOrDefaultAsync();
        if (order == null)
            return result.SetError("Nenhum pedido encontrado.");

        if (order.Status != OrderStatus.PENDING)
            return result.SetError("Somente pedidos com status 'PENDING' podem ser atualizados.");

        var dishIds = updatedItems.Select(i => i.DishId).ToList();
        var dishes = await _dishCollection.Find(d => dishIds.Contains(d.Id)).ToListAsync();

        if (dishes.Count != updatedItems.Count)
            return result.SetError("Um ou mais pratos não foram encontrados.");

        var totalPrice = updatedItems.Sum(item =>
        {
            var dish = dishes.FirstOrDefault(d => d.Id == item.DishId);
            if (dish.SpecialOffer is null)
            {
                return dish != null ? dish.Price * item.Quantity : 0;
            }
            return dish != null ? dish.SpecialOffer.NewPrice * item.Quantity : 0;
        });

        var update = Builders<Order>.Update
            .Set(o => o.Items, updatedItems.Select(i => new OrderItem
            {
                DishId = i.DishId,
                Quantity = i.Quantity
            }).ToList())
            .Set(o => o.TotalPrice, totalPrice)
            .Set(o => o.UpdatedAt, DateTime.UtcNow);

        await _ordersCollection.UpdateOneAsync(o => o.Id == orderId, update);

        var updatedOrder = await _ordersCollection.Find(o => o.Id == orderId).FirstOrDefaultAsync();
        return result.SetSuccess(updatedOrder!);
    }
    public async Task<ServiceResult<Order>> RemoveItemFromOrder(string orderId, string dishId)
    {
        var result = new ServiceResult<Order>();

        var order = await _ordersCollection.Find(o => o.Id == orderId).FirstOrDefaultAsync();
        if (order == null)
            return result.SetError("Pedido não encontrado.");

        if (order.Status != OrderStatus.PENDING)
            return result.SetError("Somente pedidos com status 'PENDING' podem ser modificados.");

        var itemToRemove = order.Items.FirstOrDefault(i => i.DishId == dishId);
        if (itemToRemove == null)
            return result.SetError("O item especificado não está presente no pedido.");

        order.Items.Remove(itemToRemove);

        var dishes = await _dishCollection.Find(d => order.Items.Select(i => i.DishId).Contains(d.Id)).ToListAsync();
        var totalPrice = order.Items.Sum(item =>
        {
            var dish = dishes.FirstOrDefault(d => d.Id == item.DishId);
            return dish != null ? dish.Price * item.Quantity : 0;
        });

        // Atualizar o pedido no banco de dados
        var update = Builders<Order>.Update
            .Set(o => o.Items, order.Items)
            .Set(o => o.TotalPrice, totalPrice)
            .Set(o => o.UpdatedAt, DateTime.UtcNow);

        await _ordersCollection.UpdateOneAsync(o => o.Id == orderId, update);

        // Buscar o pedido atualizado
        var updatedOrder = await _ordersCollection.Find(o => o.Id == orderId).FirstOrDefaultAsync();
        return result.SetSuccess(updatedOrder!);
    }
    public async Task<ServiceResult<Order>> UpdateOrderStatus(string orderId, OrderStatus newStatus)
    {
        var result = await GetValidatedOrder(orderId);
        if (!result.Success)
            return result;

        var update = Builders<Order>.Update
            .Set(o => o.Status, newStatus)
            .Set(o => o.UpdatedAt, DateTime.UtcNow);

        await _ordersCollection.UpdateOneAsync(o => o.Id == orderId, update);

        var updatedOrder = await _ordersCollection.Find(o => o.Id == orderId).FirstOrDefaultAsync();
        return new ServiceResult<Order>().SetSuccess(updatedOrder!);
    }
    public async Task<ServiceResult<bool>> DeleteOrder(string orderId)
    {
        var result = new ServiceResult<bool>();

        var deleteResult = await _ordersCollection.DeleteOneAsync(o => o.Id == orderId);
        if (deleteResult.DeletedCount == 0)
            return result.SetError("Pedido não encontrado ou não pôde ser excluído.");

        return result.SetSuccess(true);
    }

    public async Task<ServiceResult<List<CustomerOrderDto>>> GetAllOrders(string? customerId = null, OrderStatus? status = null)
    {
        var result = new ServiceResult<List<CustomerOrderDto>>();

        var filterBuilder = Builders<Order>.Filter;
        var filters = new List<FilterDefinition<Order>>();

        if (!string.IsNullOrEmpty(customerId))
            filters.Add(filterBuilder.Eq(o => o.CustomerId, customerId));

        if (status.HasValue)
            filters.Add(filterBuilder.Eq(o => o.Status, status.Value));

        var filter = filters.Any() ? filterBuilder.And(filters) : filterBuilder.Empty;

        var orders = await _ordersCollection.Find(filter).ToListAsync();
        if (!orders.Any())
            return result.SetError("Nenhum pedido encontrado.");

        var chefIds = orders.Select(o => o.ChefId).Distinct().ToList();

        var chefs = await _userCollection.Find(u => chefIds.Contains(u.Id)).ToListAsync();
        var chefDict = chefs.ToDictionary(c => c.Id, c => c);

        var customerOrders = orders.Select(order =>
        {
            var chef = chefDict.GetValueOrDefault(order.ChefId);

            return new CustomerOrderDto
            {
                Id = order.Id,
                OrderNumber = order.OrderNumber,
                ChefId = order.ChefId,
                ChefName = chef?.Name ?? "Chef não encontrado",
                ChefInitials = chef?.Initials ?? string.Empty,
                CustomerName = order.CustomerName,
                Items = order.Items.Select(item => new OrderItemDto
                {
                    DishId = item.DishId,
                    Quantity = item.Quantity,
                    DishName = item.DishName
                }).ToList(),
                TotalPrice = order.TotalPrice,
                Status = order.Status,
                CreatedAt = order.CreatedAt,
                UpdatedAt = order.UpdatedAt
            };
        }).ToList();

        return result.SetSuccess(customerOrders);
    }

    private async Task<ServiceResult<Order>> GetValidatedOrder(string orderId)
    {
        var order = await _ordersCollection.Find(o => o.Id == orderId).FirstOrDefaultAsync();
        if (order == null)
            return new ServiceResult<Order>().SetError("Pedido não encontrado.");

        return new ServiceResult<Order>().SetSuccess(order);
    }

    public async Task<ServiceResult<List<Order>>> GetOrdersByChef(string chefId, OrderStatus? status = null)
    {
        var result = new ServiceResult<List<Order>>();

        var filterBuilder = Builders<Order>.Filter;
        var filters = new List<FilterDefinition<Order>>
    {
        filterBuilder.Eq(o => o.ChefId, chefId)
    };

        if (status.HasValue)
            filters.Add(filterBuilder.Eq(o => o.Status, status.Value));

        var filter = filters.Count > 0 ? filterBuilder.And(filters) : filterBuilder.Empty;

        var orders = await _ordersCollection.Find(filter).ToListAsync();
        if (!orders.Any())
            return result.SetError("Nenhum pedido encontrado para este chef.");

        return result.SetSuccess(orders);
    }

}


