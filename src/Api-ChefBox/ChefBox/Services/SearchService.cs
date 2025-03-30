using ChefBox.Models;
using ChefBox.Models.Enums;
using ChefBox.Configurations;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace ChefBox.Services;

public class SearchService
{
    private readonly IMongoCollection<User> _userCollection;
    private readonly IMongoCollection<Dish> _dishCollection;

    public SearchService(IOptions<MongoDbSettings> settings)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var db = client.GetDatabase(settings.Value.DatabaseName);
        _userCollection = db.GetCollection<User>("User");
        _dishCollection = db.GetCollection<Dish>("Dish");
    }

    public async Task<ServiceResult<IEnumerable<User>>> SearchChefsByName(string? name = null, FoodType? foodType = null, string? city = null)
    {
        var filters = new List<FilterDefinition<User>>
        {
            Builders<User>.Filter.Eq(u => u.Type, "CHEF")
        };

        if (!string.IsNullOrEmpty(name))
        {
            filters.Add(Builders<User>.Filter.Regex(u => u.Name, new MongoDB.Bson.BsonRegularExpression(name, "i")));
        }

        if (foodType.HasValue)
        {
            filters.Add(Builders<User>.Filter.Eq(u => u.FoodType, foodType));
        }

        if (!string.IsNullOrEmpty(city))
        {
            filters.Add(Builders<User>.Filter.Regex(u => u.City, new MongoDB.Bson.BsonRegularExpression(city, "i")));
        }

        var filter = Builders<User>.Filter.And(filters);

        var chefs = await _userCollection.Find(filter).ToListAsync();
        chefs.ForEach(chef => chef.Password = "");

        return new ServiceResult<IEnumerable<User>>(chefs);
    }

    public async Task<ServiceResult<IEnumerable<Dish>>> SearchDishesByName(string? name = null, FoodType? foodType = null)
    {
        var filters = new List<FilterDefinition<Dish>>();

        if (!string.IsNullOrEmpty(name))
        {
            filters.Add(Builders<Dish>.Filter.Regex(d => d.Name, new MongoDB.Bson.BsonRegularExpression(name, "i")));
        }

        if (foodType.HasValue)
        {
            filters.Add(Builders<Dish>.Filter.Eq(d => d.FoodType, foodType));
        }

        var filter = filters.Any() ? Builders<Dish>.Filter.And(filters) : Builders<Dish>.Filter.Empty;

        var dishes = await _dishCollection.Find(filter).ToListAsync();
        return new ServiceResult<IEnumerable<Dish>>(dishes);
    }
}
