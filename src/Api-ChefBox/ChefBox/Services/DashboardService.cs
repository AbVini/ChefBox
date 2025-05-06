using ChefBox.Models;
using ChefBox.Configurations;
using ChefBox.Dtos;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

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

    
}