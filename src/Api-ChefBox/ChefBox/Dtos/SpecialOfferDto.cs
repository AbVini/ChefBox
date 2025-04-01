using System.ComponentModel.DataAnnotations;

namespace ChefBox.Dtos;

public class SpecialOfferDto
{
    [Required, Range(0.01, 10000)]
    public decimal NewPrice { get; set; }

    public DateTime ExpiresAt { get; set; }

}

public class SpecialOfferUpdateDto
{
    [Range(0.01, 10000)]
    public decimal? NewPrice { get; set; } = null;

    public DateTime? ExpiresAt { get; set; } = null;

}