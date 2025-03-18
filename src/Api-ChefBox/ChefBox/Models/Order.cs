using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace ChefBox.Models;

public class Order
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; }

    [BsonElement("customerId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string CustomerId { get; set; }

    [BsonElement("chefId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string ChefId { get; set; }

    [BsonElement("items")]
    public List<OrderItem> Items { get; set; }

    [BsonElement("totalPrice")]
    public decimal TotalPrice { get; set; }

    [BsonElement("status")]
    public string Status { get; set; } // "PENDING", "ACCEPTED", "REJECTED", "DELIVERED"

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("updatedAt")]
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    
}

public class OrderItem
{
    [BsonRepresentation(BsonType.ObjectId)]
    public string DishId { get; set; }

    [BsonElement("quantity")]
    public int Quantity { get; set; }
}
