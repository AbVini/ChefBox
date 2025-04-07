using ChefBox.Models;
using ChefBox.Models.Enums;
using MongoDB.Driver;

namespace ChefBox.Services
{
    public class AcceptanceService
    {
        private readonly IMongoCollection<Order> _ordersCollection;

        public AcceptanceService(IMongoCollection<Order> ordersCollection)
        {
            _ordersCollection = ordersCollection;
        }

        public async Task<ServiceResult<List<Order>>> GetPendingOrders(string chefId)
        {
            var result = new ServiceResult<List<Order>>();

            var orders = await _ordersCollection
                .Find(order => order.ChefId == chefId && order.Status == OrderStatus.PENDING)
                .ToListAsync();

            if (orders == null || orders.Count == 0)
                return result.SetError("Nenhum pedido pendente encontrado.");

            return result.SetSuccess(orders);
        }

        public async Task<ServiceResult<Order>> UpdateOrderStatus(string orderId, string chefId, string status)
        {
            var result = await GetValidatedOrder(orderId, chefId);
            if (!result.Success)
                return result;

            var order = result.Data;

            if (order.Status != OrderStatus.PENDING)
                return new ServiceResult<Order>().SetError("Apenas pedidos pendentes podem ser atualizados.");

            if (!Enum.TryParse(status, out OrderStatus newStatus))
                return new ServiceResult<Order>().SetError("Status inválido.");

            var update = Builders<Order>.Update
                .Set(o => o.Status, newStatus)
                .Set(o => o.UpdatedAt, DateTime.UtcNow);

            await _ordersCollection.UpdateOneAsync(o => o.Id == orderId, update);

            var updatedOrder = await _ordersCollection.Find(o => o.Id == orderId).FirstOrDefaultAsync();
            return new ServiceResult<Order>().SetSuccess(updatedOrder!);
        }

        private async Task<ServiceResult<Order>> GetValidatedOrder(string orderId, string chefId)
        {
            var order = await _ordersCollection.Find(o => o.Id == orderId && o.ChefId == chefId).FirstOrDefaultAsync();
            if (order == null)
                return new ServiceResult<Order>().SetError("Pedido não encontrado ou não pertence a este CHEF.");

            return new ServiceResult<Order>().SetSuccess(order);
        }
    }
}
