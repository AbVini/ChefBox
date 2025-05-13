using ChefBox.Services.Seeders;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace ChefBox.Controllers;

[ApiController]
[Route("api/seeder")]
public class SeederController(DataSeeder dataSeeder) : ControllerBase
{
    [HttpPost("users")]
    public async Task<IActionResult> SeedUsers()
    {
        await dataSeeder.SeedUsers();
        return Ok(new { message = "Usuários criados com sucesso!" });
    }

    [HttpPost("dishes")]
    public async Task<IActionResult> SeedDishes()
    {
        await dataSeeder.SeedDishes();
        return Ok(new { message = "Marmitas criadas com sucesso!" });
    }

    [HttpPost("orders")]
    public async Task<IActionResult> SeedOrders()
    {
        await dataSeeder.SeedOrders();
        return Ok(new { message = "Pedidos criados com sucesso!" });
    }

    [HttpPost("notifications")]
    public async Task<IActionResult> SeedNotifications()
    {
        await dataSeeder.SeedNotifications();
        return Ok(new { message = "Notificações criadas com sucesso!" });
    }

    [HttpPost("operating-hours")]
    public async Task<IActionResult> SeedOperatingHours()
    {
        await dataSeeder.SeedOperatingHours();
        return Ok(new { message = "Horários de funcionamento criados com sucesso!" });
    }

    [HttpPost("additional-reviews")]
    public async Task<IActionResult> SeedAdditionalReviews()
    {
        await dataSeeder.SeedAdditionalReviews();
        return Ok(new { message = "Reviews adicionais criadas com sucesso!" });
    }

    [HttpPost("special-offers")]
    public async Task<IActionResult> SeedSpecialOffers()
    {
        await dataSeeder.SeedSpecialOffers();
        return Ok(new { message = "Ofertas especiais criadas com sucesso!" });
    }

    [HttpPost("all")]
    public async Task<IActionResult> SeedAll()
    {
        await dataSeeder.SeedAll();
        return Ok(new { message = "Base de dados populada com sucesso!" });
    }
}