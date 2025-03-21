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

    [HttpPost("all")]
    public async Task<IActionResult> SeedAll()
    {
        await dataSeeder.SeedAll();
        return Ok(new { message = "Base de dados populada com sucesso!" });
    }
}