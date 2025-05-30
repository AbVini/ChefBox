using ChefBox.Configurations;
using ChefBox.Dtos;
using ChefBox.Models;
using Microsoft.Extensions.Options;
using MongoDB.Bson;
using MongoDB.Driver;

namespace ChefBox.Services.Users;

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

    public ServiceResult<User> Create(CreateUserDto dto, string type)
    {
        var result = new ServiceResult<User>();

        var emailFilter = Builders<User>.Filter.Eq(u => u.Email, dto.Email);
        var emailInUse = _collection.Find(emailFilter).FirstOrDefault();

        if (emailInUse != null)
        {
            return result.SetError("email_in_use");
        }

        _collection.InsertOne(CreateUserFactory.Handle(dto, type));

        var newUser = _collection.Find(u => u.Email == dto.Email).FirstOrDefault();
        return result.SetSuccess(newUser);
    }

    public ServiceResult<User> Update(string userId, UpdateUserDto dto)
    {
        var result = new ServiceResult<User>();
        var userFilter = Builders<User>.Filter.Eq(u => u.Id, userId);

        var userDb = _collection.Find(userFilter).FirstOrDefault();

        var updateDefinitions = new List<UpdateDefinition<User>>();


        if (userDb == null)
        {
            return result.SetError("user_not_find");
        }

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
            var tempUser = new User { Name = dto.Name };
            updateDefinitions.Add(Builders<User>.Update.Set(u => u.Initials, tempUser.Initials));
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

        return result.SetSuccess(updatedUser);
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

    public async Task<bool> UpdateChefScheduleAsync(
        string chefId,
        bool isOpen,
        List<OperatingHours> operatingHours)
    {
        var userObjectId = ObjectId.Parse(chefId);

        foreach (var dayItem in operatingHours)
        {
            if (string.IsNullOrWhiteSpace(dayItem.Id) || !ObjectId.TryParse(dayItem.Id, out _))
            {
                dayItem.Id = ObjectId.GenerateNewId().ToString();
            }
        }

        var filterByUser = Builders<User>.Filter
            .Eq(u => u.Id, userObjectId.ToString()) &
            Builders<User>.Filter.Eq(u => u.Type, "CHEF");

        var updateIsOpen = Builders<User>.Update
            .Set(u => u.IsOpen, isOpen)
            .Set(u => u.UpdatedAt, DateTime.UtcNow);

        await _collection.UpdateOneAsync(filterByUser, updateIsOpen);

        foreach (var dayItem in operatingHours)
        {
            var isTimeEmpty = dayItem.OpeningTime == TimeSpan.Zero ||
                              dayItem.ClosingTime == TimeSpan.Zero;

            if (isTimeEmpty)
            {
                var pull = Builders<User>.Update.PullFilter(
                    u => u.OperatingHours,
                    Builders<OperatingHours>.Filter.Eq(o => o.DayOfWeek, dayItem.DayOfWeek)
                );

                await _collection.UpdateOneAsync(filterByUser, pull);
            }
            else
            {
                var dayFilter = filterByUser & Builders<User>.Filter.Eq("OperatingHours.DayOfWeek", dayItem.DayOfWeek);

                var updateElem = Builders<User>.Update
                    .Set("OperatingHours.$.OpeningTime", dayItem.OpeningTime)
                    .Set("OperatingHours.$.ClosingTime", dayItem.ClosingTime)
                    .Set(u => u.UpdatedAt, DateTime.UtcNow);

                var result = await _collection.UpdateOneAsync(dayFilter, updateElem);

                if (result.MatchedCount == 0)
                {
                    var push = Builders<User>.Update
                        .Push(u => u.OperatingHours, dayItem)
                        .Set(u => u.UpdatedAt, DateTime.UtcNow);

                    await _collection.UpdateOneAsync(filterByUser, push);
                }
            }
        }

        return true;
    }


    public async Task<ServiceResult<List<OperatingHours>>> GetOperatingHoursAsync(string userId)
    {
        var user = await _collection.Find(u => u.Id == userId && u.Type.ToUpper() == "CHEF").FirstOrDefaultAsync();

        if (user == null)
            return new ServiceResult<List<OperatingHours>>().SetError("Chef não encontrado.");

        return new ServiceResult<List<OperatingHours>>(user.OperatingHours);
    }


    public async Task<ServiceResult<UserPaymentInfoListDto>> GetPaymentInfosByUserIdAsync(string userId)
    {
        var user = await _collection.Find(u => u.Id == userId).FirstOrDefaultAsync();

        if (user == null)
            return new ServiceResult<UserPaymentInfoListDto>().SetError($"User with ID {userId} not found");

        return new ServiceResult<UserPaymentInfoListDto>(new UserPaymentInfoListDto(user));
    }

    public async Task<ServiceResult<List<PaymentInfoDto>>> GetPaymentInfosAsync(string userId)
    {
        var user = await _collection.Find(u => u.Id == userId).FirstOrDefaultAsync();

        if (user == null)

            return new ServiceResult<List<PaymentInfoDto>>().SetError($"User with ID {userId} not found");

        var paymentInfoDtos = user.PaymentInfo
            .Select(p => new PaymentInfoDto(p))
            .ToList();

        return new ServiceResult<List<PaymentInfoDto>>(paymentInfoDtos);
    }

    //with this approach we are replacing the entire list of payment infos, so its not necessary secundary methods to add or remove
    //if you want to add or remove a payment info, you can just call this method with the new list of payment infos
    public async Task<ServiceResult<List<PaymentInfoDto>>> UpdatePaymentInfosAsync(string userId, UpdatePaymentInfosDto updatePaymentInfoDto)
    {
        var user = await _collection.Find(u => u.Id == userId).FirstOrDefaultAsync();

        if (user == null)
            return new ServiceResult<List<PaymentInfoDto>>().SetError($"User with ID {userId} not found");


        var newPaymentInfos = new List<PaymentInfo>();

        foreach (var itemDto in updatePaymentInfoDto.PaymentInfos)
        {
            var paymentInfo = new PaymentInfo
            {
                PaymentType = itemDto.PaymentType,
                PaymentKey = itemDto.PaymentKey
            };

            newPaymentInfos.Add(paymentInfo);
        }

        // replace the entire list of payment infos and update the updatedAt field
        user.PaymentInfo = newPaymentInfos;
        user.UpdatedAt = DateTime.UtcNow;

        await _collection.ReplaceOneAsync(u => u.Id == userId, user);

        return new ServiceResult<List<PaymentInfoDto>>(
            newPaymentInfos.Select(p => new PaymentInfoDto(p)).ToList()
        );
    }

}