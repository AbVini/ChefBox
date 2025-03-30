using ChefBox.Configurations;
using ChefBox.Dtos;
using ChefBox.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace ChefBox.Services
{
    public class OrderReviewService
    {
        private readonly IMongoCollection<OrderReview> _collection;
        public OrderReviewService(IOptions<MongoDbSettings> settings)
        {
            var client = new MongoClient(settings.Value.ConnectionString);
            var db = client.GetDatabase(settings.Value.DatabaseName);
            _collection = db.GetCollection<OrderReview>("OrderReview");
        }

        public async Task AddReviewAsync(OrderReviewCreateDTO reviewDto)
        {
            var newReview = new OrderReview
            {
                OrderId = reviewDto.OrderId,
                CustomerId = reviewDto.CustomerId,
                Rating = reviewDto.Rating,
                Review = reviewDto.Comment,
                CreatedAt = DateTime.UtcNow
            };

            await _collection.InsertOneAsync(newReview);
        }

        public async Task<List<OrderReviewDTO>> GetReviewsByOrderIdAsync(string orderId)
        {
            var reviews = await _collection.Find(r => r.OrderId == orderId).ToListAsync();

            return [.. reviews.Select(r => new OrderReviewDTO
            {
                Id = r.Id,
                OrderId = r.OrderId,
                CustomerId = r.CustomerId,
                Rating = r.Rating,
                Comment = r.Review,
                CreatedAt = r.CreatedAt.ToString("yyyy-MM-ddTHH:mm:ssZ")
            })];
        }
    }
}
