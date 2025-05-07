using ChefBox.Models;
using ChefBox.Configurations;
using ChefBox.Dtos;
using Microsoft.Extensions.Options;
using MongoDB.Driver;
using ChefBox.Models.Enums;

namespace ChefBox.Services;

public class DashboardService
{
    private readonly IMongoCollection<Dish> _dishCollection;
    private readonly IMongoCollection<Order> _orderCollection;

    public DashboardService(IOptions<MongoDbSettings> settings)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var db = client.GetDatabase(settings.Value.DatabaseName);
        _dishCollection = db.GetCollection<Dish>("Dish");
        _orderCollection = db.GetCollection<Order>("Order");
    }
    public async Task<ServiceResult<DashboardTotalsDto>> GetDashboardTotalsAsync(string chefId)
    {
        try
        {
            var totalDishesTask = GetTotalDishCountAsync(chefId);
            var totalOrdersTask = GetTotalOrderCountAsync(chefId);
            var validSpecialOffersTask = GetValidSpecialOfferDishCountAsync(chefId);

            await Task.WhenAll(
                totalDishesTask, 
                totalOrdersTask, 
                validSpecialOffersTask
            );
            
            var dashboardTotals = new DashboardTotalsDto
            {
                TotalDishes = await totalDishesTask,
                TotalOrders = await totalOrdersTask,
                TotalValidSpecialOffers = await validSpecialOffersTask
            };

            return new ServiceResult<DashboardTotalsDto>(dashboardTotals);
        }
        catch (Exception ex)
        {
            return new ServiceResult<DashboardTotalsDto>().SetError($"Erro ao obter totalizadores do dashboard: {ex.Message}");
        }
    }
    
    public async Task<long> GetValidSpecialOfferDishCountAsync(string chefId)
    {
        var currentDate = DateTime.UtcNow;
        var filter = Builders<Dish>.Filter.And(
            Builders<Dish>.Filter.Eq(d => d.ChefId, chefId),
            Builders<Dish>.Filter.Ne(d => d.SpecialOffer, null),
            Builders<Dish>.Filter.Gt(d => d.SpecialOffer.ExpiresAt, currentDate)
        );
        
        var count = await _dishCollection.CountDocumentsAsync(filter);
    
        return count;
    }
    
    private async Task<long> GetTotalOrderCountAsync(string chefId)
    {
        var filter = Builders<Order>.Filter.Eq(o => o.ChefId, chefId);
        return await _orderCollection.CountDocumentsAsync(filter);
    }
    
    private async Task<long> GetTotalDishCountAsync(string chefId)
    {
        var filter = Builders<Dish>.Filter.Eq(d => d.ChefId, chefId);
        return await _dishCollection.CountDocumentsAsync(filter);
    }
    
   public async Task<ServiceResult<List<Order>>> GetLatestPendingAndAcceptedOrders(string chefId)
    {
        var result = new ServiceResult<List<Order>>();
        if (string.IsNullOrEmpty(chefId))
            return result.SetError("Id do chef inválido.");
        
        try 
        {
            // Excluding orders with status REJECTED and DELIVERED
            var filter = Builders<Order>.Filter.And(
                Builders<Order>.Filter.Eq(o => o.ChefId, chefId),
                Builders<Order>.Filter.Nin(o => o.Status, new[] { OrderStatus.REJECTED, OrderStatus.DELIVERED })
            );
            
            //TODO: Change to aggregation pipeline to improve performance returning only the last 5 orders instead of all orders
            var allOrders = await _orderCollection
                .Find(filter)
                .ToListAsync();
            
            // Showing the orders in the following order: PENDING, ACCEPTED, and then the rest (only the last 5)
            var orderedOrders = allOrders
                .OrderBy(o => o.Status == OrderStatus.PENDING ? 1 : 
                            o.Status == OrderStatus.ACCEPTED ? 2 : 3)
                .ThenByDescending(o => o.CreatedAt)
                .Take(5)
                .ToList();
            
            if (!orderedOrders.Any()){
                return result.SetError("Nenhum pedido encontrado.");
            }
                
            return result.SetSuccess(orderedOrders);
        }
        catch (Exception ex)
        {
            return result.SetError($"Erro ao buscar pedidos: {ex.Message}");
        }
    }
    
}