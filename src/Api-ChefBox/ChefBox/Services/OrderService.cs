using ChefBox.Configurations;
using ChefBox.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace ChefBox.Services
{
    public class OrderService
    {
        private readonly IMongoCollection<Order> _ordersCollection;

        public OrderService(IOptions<MongoDbSettings> settings)
        {
            var client = new MongoClient(settings.Value.ConnectionString);
            var db = client.GetDatabase(settings.Value.DatabaseName);
            _ordersCollection = db.GetCollection<Order>("Order");
        }

        public async Task<ServiceResult<List<Order>>> GetOrderHistory(string customerId)
        {
            var result = new ServiceResult<List<Order>>();

            var orders = await _ordersCollection
                .Find(order => order.CustomerId.Trim().Equals(customerId))
                .ToListAsync();

            if (orders == null || orders.Count == 0)
                return result.SetError("Nenhum pedido encontrado. " + customerId + " " + orders);

            return result.SetSuccess(orders);
        }


        public async Task<ServiceResult<Order>> AddReview(string orderId, string customerId, Review review)
        {
            var order = await _ordersCollection.Find(o => o.Id.ToString().Equals(orderId) && o.CustomerId.Trim().Equals(customerId)).FirstOrDefaultAsync();
            if (order == null)
                return new ServiceResult<Order>().SetError("Pedido não encontrado");

            if (order.Status != "DELIVERED")
                return new ServiceResult<Order>().SetError("Pedido não entregue");

            review.CustomerId = customerId;
            order.Reviews.Add(review);

            var update = Builders<Order>.Update.Set(o => o.Reviews, order.Reviews);
            await _ordersCollection.UpdateOneAsync(o => o.Id == orderId, update);

            return new ServiceResult<Order>(order);

        }

    }
}
