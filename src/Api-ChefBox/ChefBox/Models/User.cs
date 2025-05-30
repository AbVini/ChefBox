using ChefBox.Models.Enums;
using ChefBox.Utils;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace ChefBox.Models;

public class User
{

    private string _name = string.Empty;

    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    [BsonElement("name")]
    public string Name
    {
        get => _name;
        set
        {
            _name = value;
            Initials = InitialsGenerator.Generate(value);
        }
    }

    [BsonElement("initials")]
    public string Initials { get; set; } = string.Empty;

    [BsonElement("email")]
    public string Email { get; set; } = string.Empty;

    [BsonElement("password")]
    public string Password { get; set; } = string.Empty;

    [BsonElement("type")]
    public string Type { get; set; } = string.Empty; // "CUSTOMER", "CHEF", "ADMIN"

    [BsonElement("foodType")]
    [BsonRepresentation(BsonType.String)]
    public FoodType? FoodType { get; set; }

    [BsonElement("address")]
    public string Address { get; set; } = string.Empty;

    [BsonElement("city")]
    public string City { get; set; } = string.Empty;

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

    [BsonElement("paymentInfo")]
    public List<PaymentInfo> PaymentInfo { get; set; } = new List<PaymentInfo>();

}

public class PaymentInfo
{
    [BsonElement("paymentType")]
    [BsonRepresentation(BsonType.String)]
    public PaymentType PaymentType { get; set; }

    [BsonElement("paymentKey")]
    public string PaymentKey { get; set; } = string.Empty;
}



