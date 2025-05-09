using ChefBox.Dtos;
using ChefBox.Services.Users;
using ChefBox.Utils;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers
{
    [ApiController]
    [Route("api/chef")]
    public class ChefController : ControllerBase
    {
        private readonly UserService _userService;

        public ChefController(UserService userService)
        {
            _userService = userService;
        }

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll()
        {
            var result = await _userService.GetAllChefs();
            return Ok(result.Data);
        }

        [HttpPut("update-schedule/{chefId}")]
        [Authorize]
        public async Task<IActionResult> UpdateSchedule([FromRoute] string chefId, [FromBody] UpdateScheduleDto dto)
        {
            if (string.IsNullOrEmpty(chefId))
                return BadRequest(new { message = "O ID do chef é obrigatório." });

            if (dto == null)
                return BadRequest(new { message = "Os dados de atualização são obrigatórios." });

            bool result = await _userService.UpdateChefScheduleAsync(chefId, dto.IsOpen, dto.OperatingHours);

            if (!result)
                return BadRequest(new { message = "Não foi possível atualizar os horários." });

            return Ok(new { message = "Horários e status atualizados com sucesso." });
        }

        [HttpPut("payment-infos")]
        [Authorize(Roles = "CHEF")]
        public async Task<IActionResult> ReplacePaymentInfos(
            [FromBody] UpdatePaymentInfosDto updatePaymentInfosDto)
        {
            var chefId = UserClaims.Id(User);
            
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var result = await _userService.UpdatePaymentInfosAsync(chefId, updatePaymentInfosDto);

            if (!result.Success)
                return BadRequest(result.GetErroResult());

            return Ok(result.Data);
        }

        [HttpGet("payment-infos")]
        [Authorize(Roles = "CHEF")]
        public async Task<IActionResult> GetPaymentInfos()
        {
            var chefId = UserClaims.Id(User);
            var result = await _userService.GetPaymentInfosAsync(chefId);

            if (!result.Success)
                return NotFound(result.GetErroResult());

            return Ok(result.Data);
        }

        [HttpGet("operating-hours")]
        [Authorize(Roles = "CHEF")]
        public async Task<IActionResult> GetMyOperatingHours()
        {
            var userId = User.Claims.FirstOrDefault(c => c.Type == "id")?.Value;

            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { message = "Usuário não autenticado." });

            var result = await _userService.GetOperatingHoursAsync(userId);

            if (!result.Success)
                return BadRequest(result.GetErroResult());

            return Ok(result.Data);
        }

    }
}
