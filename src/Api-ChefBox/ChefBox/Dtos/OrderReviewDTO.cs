using System.ComponentModel.DataAnnotations;

namespace ChefBox.Dtos
{
    public class OrderReviewCreateDTO
    {
        [Required]
        public string OrderId { get; set; } = string.Empty;

        [Required]
        public string CustomerId { get; set; } = string.Empty;

        [Range(1, 5)]
        public int Rating { get; set; }

        public string Comment { get; set; } = string.Empty;
    }

    public class OrderReviewDTO
    {
        [Required]
        public string Id { get; set; } = string.Empty;

        [Required]
        public string OrderId { get; set; } = string.Empty;

        [Required]
        public string CustomerId { get; set; } = string.Empty;

        [Range(1, 5)]
        public int Rating { get; set; }

        public string Comment { get; set; } = string.Empty;

        public string CreatedAt { get; set; } = string.Empty;
    }

}
