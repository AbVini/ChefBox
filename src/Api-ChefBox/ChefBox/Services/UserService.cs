using ChefBox.Models;
using ChefBox.Configurations;
using ChefBox.Dtos;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace ChefBox.Services;

public class UserService
{
    private readonly IMongoCollection<User> _collection;

    public UserService(IOptions<MongoDbSettings> settings)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var db = client.GetDatabase(settings.Value.DatabaseName);
        _collection = db.GetCollection<User>("User");
    }

    public async Task<IEnumerable<User>> GetAll()
    {
        return (await _collection.FindAsync(_ => true)).ToList().Select(user =>
        {
            user.Password = "";
            return user;
        });
    }

    public async Task<User?> Get(string id)
    {
        var user = await _collection
            .Find(u => u.Id == id)
            .FirstOrDefaultAsync();

        if (user != null)
        {
            user.Password = "";
        }

        return user;
    }

    public async Task<bool> Create(UserDto user)
    {
        await _collection.InsertOneAsync(new User
            { Name = user.Name, Email = user.Email, Password = user.Password, Type = "Cliente" });
        return true;
    }
}