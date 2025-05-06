using ChefBox.Models;

namespace ChefBox.Dtos;

public class DashboardTotalsDto
{
    public long TotalDishes { get; set; }
    public long TotalOrders { get; set; }
    public long TotalValidSpecialOffers { get; set; }
}