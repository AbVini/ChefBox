using System.ComponentModel.DataAnnotations;

namespace ChefBox.Dtos;

public class DishDto
{
    [Required, MinLength(3), MaxLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [Required, MinLength(10), MaxLength(500)]
    public string Description { get; set; } = string.Empty;
    
    [Required, Range(0.01, 10000)]
    public decimal Price { get; set; }
    
    public string ImageUrl { get; set; } = string.Empty;
}

public class DishUpdateDto
{
    [MinLength(3), MaxLength(100)]
    public string? Name { get; set; }
    
    [MinLength(10), MaxLength(500)]
    public string? Description { get; set; }
    
    [Range(0.01, 10000)]
    public decimal? Price { get; set; }
    
    public string? ImageUrl { get; set; }
}