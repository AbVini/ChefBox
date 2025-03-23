using ChefBox.Models;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using System.Linq;
using System.Threading.Tasks;

namespace ChefBox.Controllers
{
    [ApiController]
    [Route("api/search")]
    public class SearchController : ControllerBase
    {
        private readonly IMongoCollection<User> _userCollection;
        private readonly IMongoCollection<Dish> _dishCollection;

        public SearchController(IMongoDatabase database)
        {
            _userCollection = database.GetCollection<User>("User");
            _dishCollection = database.GetCollection<Dish>("Dish");
        }

        [HttpGet("chefs")]
        public async Task<IActionResult> SearchChefs([FromQuery] string name)
        {
            var filter = Builders<User>.Filter.And(
                Builders<User>.Filter.Eq(u => u.Type, "Chef"),
                Builders<User>.Filter.Regex(u => u.Name, new MongoDB.Bson.BsonRegularExpression(name, "i"))
            );

            var chefs = await _userCollection.Find(filter).ToListAsync();
            return Ok(chefs);
        }

        [HttpGet("dishes")]
        public async Task<IActionResult> SearchDishes([FromQuery] string name)
        {
            var filter = Builders<Dish>.Filter.Regex(d => d.Name, new MongoDB.Bson.BsonRegularExpression(name, "i"));
            var dishes = await _dishCollection.Find(filter).ToListAsync();
            return Ok(dishes);
        }
    }
}
