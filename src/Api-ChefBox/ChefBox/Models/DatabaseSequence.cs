using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace ChefBox.Models;

public class DatabaseSequence
{
    [BsonId]
    [BsonElement("_id")]
    public string Id { get; set; }
    
    [BsonElement("sequence")]
    public int Sequence { get; set; }
    
}