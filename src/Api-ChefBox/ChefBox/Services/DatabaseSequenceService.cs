using ChefBox.Models;
using ChefBox.Models.Enums;
using ChefBox.Configurations;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace ChefBox.Services;

public class DatabaseSequenceService
{
    private readonly IMongoCollection<DatabaseSequence> _databaseSequenceCollection;

    public DatabaseSequenceService(IOptions<MongoDbSettings> settings)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var db = client.GetDatabase(settings.Value.DatabaseName);
        _databaseSequenceCollection = db.GetCollection<DatabaseSequence>("DatabaseSequence");
    }

    public async Task<int> GetNextOrderNumberAsync(string fieldName)
    {
        var filter = Builders<DatabaseSequence>.Filter.Eq(s => s.Id, fieldName);
        var update = Builders<DatabaseSequence>.Update.Inc(s => s.Sequence, 1);
        var options = new FindOneAndUpdateOptions<DatabaseSequence>
        {
            ReturnDocument = ReturnDocument.After,
            IsUpsert = true
        };
        
        var sequence = await _databaseSequenceCollection.FindOneAndUpdateAsync(filter, update, options);
        return sequence.Sequence;
    }

}
