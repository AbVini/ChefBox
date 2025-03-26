using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace ChefBox.Models;

public class User
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    [BsonElement("name")]
    public string Name { get; set; } = string.Empty;

    [BsonElement("email")]
    public string Email { get; set; } = string.Empty;

    [BsonElement("password")]
    public string Password { get; set; } = string.Empty;

    [BsonElement("type")]
<<<<<<< HEAD
    public string Type { get; set; } = string.Empty; // "CUSTOMER", "CHEF"

=======
    public string Type { get; set; } = string.Empty; // "CUSTOMER", "CHEF", "ADMIN"
    
>>>>>>> dc6c04bd05e0834369f086747f82456535e53c9c
    [BsonElement("address")]
    public string Address { get; set; } = string.Empty;

    [BsonElement("about")]
    public string About { get; set; } = string.Empty;

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("updatedAt")]
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("isOpen")]
    public bool IsOpen { get; set; } = false;

    [BsonElement("operatingHours")]
    public List<OperatingHours> OperatingHours { get; set; } = new List<OperatingHours>();
}
