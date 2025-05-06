using ChefBox.Models;
using ChefBox.Configurations;
using ChefBox.Dtos;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace ChefBox.Services;

public class DishService
{
    private readonly IMongoCollection<Dish> _collection;
    private readonly IMongoCollection<User> _userCollection;
    private readonly DatabaseSequenceService _databaseSequenceService;

    public DishService(IOptions<MongoDbSettings> settings, DatabaseSequenceService databaseSequenceService)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var db = client.GetDatabase(settings.Value.DatabaseName);
        _collection = db.GetCollection<Dish>("Dish");
        _userCollection = db.GetCollection<User>("User");
        _databaseSequenceService = databaseSequenceService;
    }

    public async Task<ServiceResult<IEnumerable<Dish>>> GetAll()
    {
        var dishes = await _collection.Find(_ => true).ToListAsync();
        return new ServiceResult<IEnumerable<Dish>>(dishes);
    }

    public async Task<ServiceResult<IEnumerable<Dish>>> GetByChef(string chefId)
    {
        var dishes = await _collection.Find(d => d.ChefId == chefId).ToListAsync();
        return new ServiceResult<IEnumerable<Dish>>(dishes);
    }

    public async Task<ServiceResult<Dish>> GetById(string id)
    {
        var dish = await _collection.Find(d => d.Id == id).FirstOrDefaultAsync();
        if (dish == null)
        {
            return new ServiceResult<Dish>().SetError("Prato não encontrado");
        }
        
        return new ServiceResult<Dish>(dish);
    }

    public async Task<ServiceResult<Dish>> Create(string chefId, DishDto dishDto)
    {
        var result = new ServiceResult<Dish>();
        
        var chef = await _userCollection.Find(u => u.Id == chefId && 
                                          (u.Type == "CHEF" || u.Type == "Chef")).FirstOrDefaultAsync();
        if (chef == null)
        {
            return result.SetError("Usuário não encontrado ou não é um chef");
        }
        
        var dish = new Dish
        {
            ChefId = chefId,
            DishNumber = await _databaseSequenceService.GetNextOrderNumberAsync("DishNumber"),
            Name = dishDto.Name,
            Description = dishDto.Description,
            Price = dishDto.Price,
            ImageUrl = dishDto.ImageUrl,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        
        await _collection.InsertOneAsync(dish);
        
        return result.SetSuccess(dish);
    }

    public async Task<ServiceResult<Dish>> Update(string id, string chefId, DishUpdateDto dishDto)
    {
        var result = new ServiceResult<Dish>();
        
        var dish = await _collection.Find(d => d.Id == id && d.ChefId == chefId).FirstOrDefaultAsync();
        if (dish == null)
        {
            return result.SetError("Prato não encontrado ou você não está autorizado a modificá-lo");
        }
        
        var update = Builders<Dish>.Update.Set(d => d.UpdatedAt, DateTime.UtcNow);
        
        if (!string.IsNullOrEmpty(dishDto.Name))
        {
            update = update.Set(d => d.Name, dishDto.Name);
        }
        
        if (!string.IsNullOrEmpty(dishDto.Description))
        {
            update = update.Set(d => d.Description, dishDto.Description);
        }
        
        if (dishDto.Price.HasValue && dishDto.Price.Value > 0)
        {
            update = update.Set(d => d.Price, dishDto.Price.Value);
        }
        
        if (dishDto.ImageUrl != null)
        {
            update = update.Set(d => d.ImageUrl, dishDto.ImageUrl);
        }
        
        await _collection.UpdateOneAsync(d => d.Id == id, update);
        
        var updatedDish = await _collection.Find(d => d.Id == id).FirstOrDefaultAsync();
        
        return result.SetSuccess(updatedDish!);
    }

    public async Task<ServiceResult<bool>> Delete(string id, string chefId)
    {
        var result = new ServiceResult<bool>();
        
        var dish = await _collection.Find(d => d.Id == id && d.ChefId == chefId).FirstOrDefaultAsync();
        if (dish == null)
        {
            return result.SetError("Prato não encontrado ou você não está autorizado a modificá-lo");
        }
        
        await _collection.DeleteOneAsync(d => d.Id == id);
        
        return result.SetSuccess(true);
    }
}