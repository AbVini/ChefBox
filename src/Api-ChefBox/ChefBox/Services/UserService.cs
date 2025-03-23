using ChefBox.Configurations;
using ChefBox.Dtos;
using ChefBox.Models;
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

    public async Task<ServiceResult<IEnumerable<User>>> GetAll()
    {
        return new ServiceResult<IEnumerable<User>>(
            (await _collection.FindAsync(_ => true)).ToList().Select(user =>
            {
                user.Password = "";
                return user;
            }));
    }

    public async Task<ServiceResult<User?>> Get(string id)
    {
        var user = await _collection
            .Find(u => u.Id == id)
            .FirstOrDefaultAsync();

        if (user != null)
        {
            user.Password = "";
        }

        return new ServiceResult<User?>(user);
    }

    public async Task<ServiceResult<User>> Create(UserDto user)
    {
        var result = new ServiceResult<User>();
        var emailInUse = await _collection.Find(u => u.Email == user.Email).FirstOrDefaultAsync();

        if (emailInUse != null)
        {
            return result.SetError("email_in_user");
        }

        await _collection.InsertOneAsync(new User
        {
            Name = user.Name,
            Email = user.Email,
            Password = BCrypt.Net.BCrypt.HashPassword(user.Password),
            Type = "Cliente"
        });

        var newUser = await _collection.Find(u => u.Email == user.Email).FirstOrDefaultAsync();
        newUser.Password = "";

        return result.SetSuccess(newUser!);
    }

    public async Task<ServiceResult<IEnumerable<User>>> GetAllChefs()
    {
        var chefs = await _collection.Find(user => user.Type.ToUpper() == "CHEF").ToListAsync();

        foreach (var item in chefs)
        {
            item.Password = "";
        }

        return new ServiceResult<IEnumerable<User>>(chefs);
    }

    public async Task<bool> UpdateChefScheduleAsync(string chefId, bool isOpen, List<OperatingHours> operatingHours)
    {
        var update = Builders<User>.Update
            .Set(u => u.IsOpen, isOpen)
            .Set(u => u.OperatingHours, operatingHours)
            .Set(u => u.UpdatedAt, DateTime.UtcNow);

        var result = await _collection.UpdateOneAsync(
            u => u.Id == chefId && u.Type.ToUpper() == "CHEF", update);

        return result.ModifiedCount > 0;
    }
}