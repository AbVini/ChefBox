using ChefBox.Configurations;
using Microsoft.Extensions.Options;
using MongoDB.Driver;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ChefBox.Services
{
    public class DatabaseInitializer
    {
        private readonly IMongoClient _client;
        private readonly string _databaseName;

        public DatabaseInitializer(IOptions<MongoDbSettings> settings)
        {
            _client = new MongoClient(settings.Value.ConnectionString);
            _databaseName = settings.Value.DatabaseName;
        }

        public async Task InitializeAsync()
        {
            var database = _client.GetDatabase(_databaseName);
            
            var requiredCollections = new List<string>
            {
                "User",
                "Dish",
                "Order",
                "Notification",
                "DatabaseSequence"
            };

            var existingCollections = await GetExistingCollectionsAsync(database);

            foreach (var collectionName in requiredCollections)
            {
                if (!existingCollections.Contains(collectionName))
                {
                    await database.CreateCollectionAsync(collectionName);
                    Console.WriteLine($"Coleção '{collectionName}' foi criada.");
                }
            }
        }

        private async Task<HashSet<string>> GetExistingCollectionsAsync(IMongoDatabase database)
        {
            var existingCollections = new HashSet<string>();
            
            using (var cursor = await database.ListCollectionNamesAsync())
            {
                while (await cursor.MoveNextAsync())
                {
                    foreach (var name in cursor.Current)
                    {
                        existingCollections.Add(name);
                    }
                }
            }
            
            return existingCollections;
        }
    }
}