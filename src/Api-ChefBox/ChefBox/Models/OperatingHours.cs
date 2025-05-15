using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace ChefBox.Models
{
    public class OperatingHours
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = string.Empty;

        [BsonElement("dayOfWeek")]
        public DayOfWeek DayOfWeek { get; set; }

        [BsonElement("openingTime")]
        public TimeSpan? OpeningTime { get; set; }

        [BsonElement("closingTime")]
        public TimeSpan? ClosingTime { get; set; }
    }
}
