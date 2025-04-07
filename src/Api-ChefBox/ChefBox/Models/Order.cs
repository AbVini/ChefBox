using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace ChefBox.Models;

public class Order
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

    [BsonElement("customerId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string CustomerId { get; set; } = string.Empty;

    [BsonElement("chefId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string ChefId { get; set; } = string.Empty;

    [BsonElement("items")]
    public List<OrderItem> Items { get; set; } = new List<OrderItem>();

    [BsonElement("totalPrice")]
    public decimal TotalPrice { get; set; }

    [BsonElement("status")]
    public OrderStatus Status { get; set; } = OrderStatus.PENDING;

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("updatedAt")]
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("reviews")]
    public List<Review> Reviews { get; set; } = new List<Review>();
}

public class OrderItem
{
    [BsonElement("dishId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string DishId { get; set; } = string.Empty;

    [BsonElement("quantity")]
    public int Quantity { get; set; }
}

public class Review
{
    [BsonElement("customerId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string CustomerId { get; set; } = string.Empty;

    [BsonElement("rating")]
    public int Rating { get; set; } // Nota de 1 a 5

    [BsonElement("comment")]
    public string Comment { get; set; } = string.Empty;

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public enum OrderStatus
{
    PENDING,
    ACCEPTED,
    REJECTED,
    OUT_FOR_DELIVERY,
    DELIVERED,
}