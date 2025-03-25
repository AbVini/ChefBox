using ChefBox.Models;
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

    public async Task<ServiceResult<IEnumerable<User>>> SearchChefsByName(string name)
    {
        var chefs = await _userCollection
            .Find(u => u.Type == "Chef" && u.Name.ToLower().Contains(name.ToLower()))
            .ToListAsync();

        chefs.ForEach(chef => { chef.Password = ""; chef.Email = ""; chef.Id = "";});

        return new ServiceResult<IEnumerable<User>>(chefs);
    }

    public async Task<ServiceResult<IEnumerable<Dish>>> SearchDishesByName(string name)
    {
        var dishes = await _dishCollection
            .Find(d => d.Name.ToLower().Contains(name.ToLower()))
            .ToListAsync();

        return new ServiceResult<IEnumerable<Dish>>(dishes);
    }
}
