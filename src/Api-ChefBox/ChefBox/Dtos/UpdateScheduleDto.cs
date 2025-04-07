using ChefBox.Models;

namespace ChefBox.Dtos
{
    public class UpdateScheduleDto
    {
        public bool IsOpen { get; set; }
        public List<OperatingHours> OperatingHours { get; set; } = new List<OperatingHours>();

    }
}
