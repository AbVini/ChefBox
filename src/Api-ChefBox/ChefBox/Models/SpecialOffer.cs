using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace ChefBox.Models;

public class SpecialOffer
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    [BsonElement("chefId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string ChefId { get; set; } = string.Empty;

    [BsonElement("dishId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string DishId { get; set; } = string.Empty;

    [BsonElement("newPrice")]
    public decimal NewPrice { get; set; }

    [BsonElement("expiresAt")]
    public DateTime ExpiresAt { get; set; }
}