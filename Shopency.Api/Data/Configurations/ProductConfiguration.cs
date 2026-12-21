using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Shopency.Api.Models;

namespace Shopency.Api.Data.Configurations;

public sealed class ProductConfiguration : IEntityTypeConfiguration<Product>
{
    public void Configure(EntityTypeBuilder<Product> entity)
    {
        entity.Property(product => product.Price)
            .HasPrecision(10, 2);

        entity.Property(product => product.CurrencyCode)
            .HasMaxLength(3)
            .HasDefaultValue("USD");

        entity.HasData(
            new Product
            {
                Id = 1,
                Name = "Airpods",
                Price = 249m,
                CurrencyCode = "USD",
                Description = "Wireless earbuds with a compact charging case. Quick pairing, clear sound, and all-day battery with case top-ups.",
                BackgroundUrl = "/Products_Backgrounds/image1.png",
                ModelKey = "airPods"
            },
            new Product
            {
                Id = 2,
                Name = "Playstation 5",
                Price = 649m,
                CurrencyCode = "USD",
                Description = "Sony Interactive Entertainment's ninth-generation home video game console, first launched in November 2020, built around fast SSD loading, 4K gaming, ray tracing, and the tactile DualSense wireless controller.",
                BackgroundUrl = "/Products_Backgrounds/image5.png",
                ModelKey = "ps5"
            },
            new Product
            {
                Id = 3,
                Name = "Xbox Controller",
                Price = 64.99m,
                CurrencyCode = "USD",
                Description = "Microsoft's main gamepad for Xbox Series X|S and Xbox One, built with an asymmetric thumbstick layout, sculpted ergonomic grips, and multi-device wireless support",
                BackgroundUrl = "/Products_Backgrounds/image2.png",
                ModelKey = "xboxController"
            });
    }
}
