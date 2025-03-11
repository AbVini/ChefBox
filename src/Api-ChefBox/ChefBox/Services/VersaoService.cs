using ChefBox.Models;
using ChefBox.Configurations;
using Microsoft.Extensions.Options;
using MongoDB.Driver;
using System.Threading.Tasks;

namespace ChefBox.Services;

public class VersaoService
{
    private readonly IMongoCollection<Versao> _versaoCollection;

    public VersaoService(IOptions<MongoDbSettings> mongoDbSettings)
    {
        var mongoClient = new MongoClient(mongoDbSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mongoDbSettings.Value.DatabaseName);
        _versaoCollection = mongoDatabase.GetCollection<Versao>("Versao");
    }

    public async Task<Versao?> GetLatestVersaoAsync()
    {
        return await _versaoCollection
            .Find(_ => true)
            .SortByDescending(v => v.Id)
            .FirstOrDefaultAsync();
    }
}
