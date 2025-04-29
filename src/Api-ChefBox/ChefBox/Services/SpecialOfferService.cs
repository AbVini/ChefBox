using ChefBox.Configurations;
using ChefBox.Dtos;
using ChefBox.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace ChefBox.Services;

public class SpecialOfferService
{
    private readonly IMongoCollection<Dish> _collection;
    private readonly IMongoCollection<User> _userCollection;

    public SpecialOfferService(IOptions<MongoDbSettings> settings)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var db = client.GetDatabase(settings.Value.DatabaseName);
        _collection = db.GetCollection<Dish>("Dish");
        _userCollection = db.GetCollection<User>("User");
    }

    public async Task<ServiceResult<SpecialOffer>> GetSpecialOffer(string specialOfferId)
    {
        var result = new ServiceResult<SpecialOffer>();

        var dish = await _collection.Find(d => d.SpecialOffer.Id == specialOfferId).FirstOrDefaultAsync();
        if (dish == null || dish.SpecialOffer == null)
            return result.SetError("Promoção não encontrada.");
        return result.SetSuccess(dish.SpecialOffer);
    }

    public async Task<ServiceResult<IEnumerable<Dish>>> GetAllSpecialOffers(int pageNumber, int pageSize)
    {
        var result = new ServiceResult<IEnumerable<Dish>>();

        if (pageNumber <= 0 || pageSize <= 0)
            return result.SetError("Número da página e tamanho da página devem ser maiores que zero.");

        var dishes = await _collection
            .Find(d => d.SpecialOffer != null)
            .Skip((pageNumber - 1) * pageSize) 
            .Limit(pageSize) 
            .ToListAsync();

        return result.SetSuccess(dishes);
    }

    public async Task<ServiceResult<Dish>> CreateSpecialOffer(string dishId, string chefId, SpecialOfferDto specialOfferDto)
    {
        var result = new ServiceResult<Dish>();

        if (DateTime.UtcNow <= specialOfferDto.ExpiresAt)
            return result.SetError("A data de expiração deve ser maior que a data atual.");

        var chefValidation = await ValidateChef(chefId);
        if (!chefValidation.Success)
            return result.SetError(chefValidation.Message);

        var dishValidation = await ValidateDish(dishId);
        if (!dishValidation.Success)
            return result.SetError(dishValidation.Message);

        var dish = dishValidation.Data;

        if (dish.SpecialOffer != null && dish.SpecialOffer.ExpiresAt > DateTime.UtcNow)
            return result.SetError("Já existe uma oferta ativa para este prato.");

        var offer = new SpecialOffer
        {
            ChefId = chefId,
            DishId = dishId,
            ExpiresAt = specialOfferDto.ExpiresAt != default ? specialOfferDto.ExpiresAt : DateTime.UtcNow.AddDays(7),
            NewPrice = specialOfferDto.NewPrice,
        };

        var update = Builders<Dish>.Update
            .Set(d => d.SpecialOffer, offer)
            .Set(d => d.UpdatedAt, DateTime.UtcNow);

        await _collection.UpdateOneAsync(d => d.Id == dishId, update);

        var updatedDish = await _collection.Find(d => d.Id == dishId).FirstOrDefaultAsync();
        return result.SetSuccess(updatedDish!);
    }
    public async Task<ServiceResult<Dish>> UpdateSpecialOffer(string chefId, string specialOfferId, SpecialOfferUpdateDto specialOfferDto)
    {
        var result = new ServiceResult<Dish>();

        // Buscar o prato com a promoção específica
        var dish = await _collection.Find(d => d.SpecialOffer.Id == specialOfferId && d.ChefId == chefId).FirstOrDefaultAsync();
        if (dish == null)
            return result.SetError("Prato não encontrado ou você não está autorizado a modificá-lo.");

        // Validar o prato
        var dishValidation = await ValidateDish(dish.Id);
        if (!dishValidation.Success)
            return result.SetError(dishValidation.Message);

        var update = Builders<Dish>.Update.Set(d => d.UpdatedAt, DateTime.UtcNow);

        if (specialOfferDto.NewPrice is not null)
        {
            update = update.Set(d => d.SpecialOffer.NewPrice, specialOfferDto.NewPrice);
        }

        if (specialOfferDto.ExpiresAt is not null)
        {
            update = update.Set(d => d.SpecialOffer.ExpiresAt, specialOfferDto.ExpiresAt);
        }

        await _collection.UpdateOneAsync(d => d.SpecialOffer.Id == specialOfferId && d.ChefId == chefId, update);

        var updatedDish = await _collection.Find(d => d.SpecialOffer.Id == specialOfferId).FirstOrDefaultAsync();
        return result.SetSuccess(updatedDish!);
    }
    public async Task<ServiceResult<Dish>> DeleteSpecialOffer(string chefId, string specialOfferId)
    {
        var result = new ServiceResult<Dish>();

        // Buscar o prato com a promoção específica
        var dish = await _collection.Find(d => d.SpecialOffer.Id == specialOfferId && d.ChefId == chefId).FirstOrDefaultAsync();
        if (dish == null)
            return result.SetError("Prato não encontrado ou você não está autorizado a modificá-lo.");

        // Validar o prato
        var dishValidation = await ValidateDish(dish.Id);
        if (!dishValidation.Success)
            return result.SetError(dishValidation.Message);

        if (dish.SpecialOffer == null)
            return result.SetError("Não há promoção ativa para este prato.");

        var update = Builders<Dish>.Update
            .Set(d => d.UpdatedAt, DateTime.UtcNow)
            .Unset(d => d.SpecialOffer);

        var updateResult = await _collection.UpdateOneAsync(
            d => d.SpecialOffer.Id == specialOfferId && d.ChefId == chefId,
            update
        );

        if (updateResult.MatchedCount == 0)
            return result.SetError("Prato não encontrado ou você não está autorizado a modificá-lo.");

        var updatedDish = await _collection.Find(d => d.Id == dish.Id).FirstOrDefaultAsync();

        return result.SetSuccess(updatedDish!);
    }

    private async Task<ServiceResult<User>> ValidateChef(string chefId)
    {
        var result = new ServiceResult<User>();

        var chef = await _userCollection.Find(u => u.Id == chefId && (u.Type == "CHEF" || u.Type == "Chef")).FirstOrDefaultAsync();
        if (chef == null)
            return result.SetError("Chef não encontrado ou não é um chef válido.");

        return result.SetSuccess(chef);
    }

    private async Task<ServiceResult<Dish>> ValidateDish(string dishId)
    {
        var result = new ServiceResult<Dish>();

        var dish = await _collection.Find(d => d.Id == dishId).FirstOrDefaultAsync();

        if (dish == null)
            return result.SetError("Prato não encontrado.");

        return result.SetSuccess(dish);
    }

}
