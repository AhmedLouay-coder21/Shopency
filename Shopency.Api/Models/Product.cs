namespace Shopency.Api.Models
{
    public class Product
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public decimal Price { get; set; }
        public string CurrencyCode { get; set; } = "USD";
        public string? Description { get; set; }
        public string? ImageUrl { get; set; }
        public string? BackgroundUrl { get; set; }
        public string? ModelKey { get; set; }
        public bool IsTopProduct { get; set; }
    }
}
