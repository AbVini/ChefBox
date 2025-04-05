using ChefBox.Configurations;
using ChefBox.Dtos;
using ChefBox.Models;
using Microsoft.Extensions.Options;
using MongoDB.Bson;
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

    public ServiceResult<IEnumerable<UserMap>> GetAll()
    {
        return new ServiceResult<IEnumerable<UserMap>>(
            (_collection.Find(_ => true)).ToList().Select(user => new UserMap(user))
        );
    }

    public ServiceResult<UserMap?> Get(string id)
    {
        var filter = Builders<User>.Filter.Eq(u => u.Id, id);
        var user = _collection.Find(filter).FirstOrDefault();
        return new ServiceResult<UserMap?>(user != null ? new UserMap(user) : null);
    }

    public ServiceResult<UserMap> Create(CreateUserDto dto, string type)
    {
        var result = new ServiceResult<UserMap>();

        var emailFilter = Builders<User>.Filter.Eq(u => u.Email, dto.Email);
        var emailInUse = _collection.Find(emailFilter).FirstOrDefault();

        if (emailInUse != null)
        {
            return result.SetError("email_in_use");
        }

        var now = DateTime.Now.ToUniversalTime();

        _collection.InsertOne(new User
        {
            Name = dto.Name,
            Email = dto.Email,
            Password = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            Address = dto.Address,
            About = dto.About,
            Type = type,
            CreatedAt = now,
            UpdatedAt = now
        });

        var newUser = _collection.Find(u => u.Email == dto.Email).FirstOrDefault();
        return result.SetSuccess(new UserMap(newUser));
    }

    public ServiceResult<UserMap> Update(string userId, UpdateUserDto dto)
    {
        var result = new ServiceResult<UserMap>();
        var userFilter = Builders<User>.Filter.Eq(u => u.Id, userId);

        var userDb = _collection.Find(userFilter).FirstOrDefault();

        if (userDb == null)
        {
            return result.SetError("user_not_find");
        }

        var updateDefinitions = new List<UpdateDefinition<User>>();

        // Dados complexos

        if (!string.IsNullOrEmpty(dto.Email) && userDb.Email != dto.Email)
        {
            var emailFilter = Builders<User>.Filter.Eq(u => u.Email, dto.Email);
            var userWithEmail = _collection.Find(emailFilter).FirstOrDefault();

            if (userWithEmail != null)
            {
                return result.SetError("email_in_use");
            }

            updateDefinitions.Add(Builders<User>.Update.Set(u => u.Email, dto.Email));
        }

        if (!string.IsNullOrEmpty(dto.NewPassword))
        {
            updateDefinitions.Add(Builders<User>.Update
                .Set(u => u.Password, BCrypt.Net.BCrypt.HashPassword(dto.NewPassword)));
        }

        // Dados simples

        if (!string.IsNullOrEmpty(dto.Name))
        {
            updateDefinitions.Add(Builders<User>.Update.Set(u => u.Name, dto.Name));
        }

        if (!string.IsNullOrEmpty(dto.About))
        {
            updateDefinitions.Add(Builders<User>.Update.Set(u => u.About, dto.About));
        }

        if (!string.IsNullOrEmpty(dto.Address))
        {
            updateDefinitions.Add(Builders<User>.Update.Set(u => u.Address, dto.Address));
        }

        // Restante do fluxo

        var now = DateTime.Now.ToUniversalTime();
        updateDefinitions.Add(Builders<User>.Update.Set(u => u.UpdatedAt, now));

        var updateCombination = Builders<User>.Update.Combine(updateDefinitions);

        var updatedUser = _collection.FindOneAndUpdate(userFilter, updateCombination,
            new FindOneAndUpdateOptions<User>
            {
                ReturnDocument = ReturnDocument.After
            }
        );

        return result.SetSuccess(new UserMap(updatedUser));
    }

    public ServiceResult<UserMap> UpdateType(string id, string type)
    {
        var result = new ServiceResult<UserMap>();
        var userFilter = Builders<User>.Filter.Eq(u => u.Id, id);

        var updatedUser = _collection.FindOneAndUpdate(
            userFilter,
            Builders<User>.Update.Set(u => u.Type, type),
            new FindOneAndUpdateOptions<User> { ReturnDocument = ReturnDocument.After }
        );

        return updatedUser == null
            ? result.SetError("user_not_find")
            : result.SetSuccess(new UserMap(updatedUser));
    }

    public ServiceResult<bool> Delete(string id)
    {
        var result = new ServiceResult<bool>();
        var userFilter = Builders<User>.Filter.Eq(u => u.Id, id);
        var deleteResult = _collection.DeleteOne(userFilter);
        return deleteResult.DeletedCount > 0
            ? result.SetSuccess(true)
            : result.SetError("user_not_found");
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
        // Gera IDs para novos horários, se necessário
        foreach (var item in operatingHours)
        {
            if (string.IsNullOrWhiteSpace(item.Id))
                item.Id = ObjectId.GenerateNewId().ToString();
        }

        var update = Builders<User>.Update
            .Set(u => u.IsOpen, isOpen)
            .Set(u => u.OperatingHours, operatingHours)
            .Set(u => u.UpdatedAt, DateTime.UtcNow);

        var result = await _collection.UpdateOneAsync(
            u => u.Id == chefId && u.Type.ToUpper() == "CHEF", update);

        return result.ModifiedCount > 0;
    }

}