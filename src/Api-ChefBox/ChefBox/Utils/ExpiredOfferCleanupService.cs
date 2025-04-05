using ChefBox.Configurations;
using ChefBox.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

public class ExpiredOfferCleanupService : BackgroundService
{
    private readonly IMongoCollection<Dish> _collection;

    public ExpiredOfferCleanupService(IOptions<MongoDbSettings> settings)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var db = client.GetDatabase(settings.Value.DatabaseName);
        _collection = db.GetCollection<Dish>("Dish");
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            await CleanupExpiredOffers();
            await Task.Delay(TimeSpan.FromHours(1), stoppingToken); 
        }
    }

    private async Task CleanupExpiredOffers()
    {
        var filter = Builders<Dish>.Filter.Lte("SpecialOffer.ExpiresAt", DateTime.UtcNow);
        var update = Builders<Dish>.Update
            .Unset(d => d.SpecialOffer);

        await _collection.UpdateManyAsync(filter, update);
    }
}