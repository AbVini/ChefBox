using ChefBox.Configurations;
using ChefBox.Dtos;
using ChefBox.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace ChefBox.Services.Auth;

public class AuthService
{
    private readonly IMongoCollection<User> _collection;
    private readonly JwtService _jwtService;

    public AuthService(IOptions<MongoDbSettings> settings, JwtService jwtService)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var db = client.GetDatabase(settings.Value.DatabaseName);
        _collection = db.GetCollection<User>("User");
        _jwtService = jwtService;
    }

    public async Task<ServiceResult<JwtData>> Login(LoginDto dto)
    {
        var result = new ServiceResult<JwtData>();
        var user = await _collection.Find(u => u.Email == dto.Email).FirstOrDefaultAsync();

        if (user == null)
        {
            return result.SetError("invalid_user");
        }

        return BCrypt.Net.BCrypt.Verify(dto.Password, user.Password)
            ? result.SetSuccess(_jwtService.Generate(user))
            : result.SetError("password_or_email_wrong");
    }
}