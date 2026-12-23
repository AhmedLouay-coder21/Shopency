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
                ImageUrl = "/Products_Images/Airpods.png",
                BackgroundUrl = "/Products_Backgrounds/image1.png",
                ModelKey = "airPods",
                IsTopProduct = true
            },
            new Product
            {
                Id = 2,
                Name = "Playstation 5",
                Price = 649.99m,
                CurrencyCode = "USD",
                Description = "Sony Interactive Entertainment's ninth-generation home video game console, first launched in November 2020, built around fast SSD loading, 4K gaming, ray tracing, and the tactile DualSense wireless controller.",
                ImageUrl = "/Products_Images/PS5.png",
                BackgroundUrl = "/Products_Backgrounds/image2.png",
                ModelKey = "ps5",
                IsTopProduct = true
            },
            new Product
            {
                Id = 3,
                Name = "Xbox Controller",
                Price = 64.99m,
                CurrencyCode = "USD",
                Description = "Microsoft's main gamepad for Xbox Series X|S and Xbox One, built with an asymmetric thumbstick layout, sculpted ergonomic grips, and multi-device wireless support",
                ImageUrl = "/Products_Images/Xbox_SeriesX_Controller.png",
                BackgroundUrl = "/Products_Backgrounds/image3.png",
                ModelKey = "xboxController",
                IsTopProduct = true
            },
            new Product
            {
                Id = 4,
                Name = "Xbox Series X",
                Price = 799.99m,
                CurrencyCode = "USD",
                Description = "Microsoft's high-performance home console with fast SSD loading, 4K gaming, and Quick Resume.",
                ImageUrl = "/Products_Images/Xbox_Series_X.png",
                BackgroundUrl = "/Products_Backgrounds/image4.png"
            },
            new Product
            {
                Id = 5,
                Name = "Xbox Series S",
                Price = 499.99m,
                CurrencyCode = "USD",
                Description = "Compact all-digital Xbox console with fast SSD loading and Quick Resume.",
                ImageUrl = "/Products_Images/Xbox_Series_S.png",
                BackgroundUrl = "/Products_Backgrounds/image5.png"
            },
            new Product
            {
                Id = 6,
                Name = "Nintendo Switch 2",
                Price = 499.99m,
                CurrencyCode = "USD",
                Description = "Nintendo's hybrid console that plays on the TV or handheld, with a larger screen and detachable magnetic Joy-Con 2 controllers.",
                ImageUrl = "/Products_Images/Nintendo_Switch_2.png",
                BackgroundUrl = "/Products_Backgrounds/image6.png"
            },
            new Product
            {
                Id = 7,
                Name = "Nintendo Switch OLED",
                Price = 399.99m,
                CurrencyCode = "USD",
                Description = "Nintendo hybrid console with a vivid 7-inch OLED screen, a wide adjustable stand, and handheld or TV play.",
                ImageUrl = "/Products_Images/Nintendo_Switch_OLED.png",
                BackgroundUrl = "/Products_Backgrounds/image7.png"
            },
            new Product
            {
                Id = 8,
                Name = "Steam Deck OLED",
                Price = 789.00m,
                CurrencyCode = "USD",
                Description = "Valve's handheld gaming PC with an HDR OLED screen, full-size controls, and access to your Steam library.",
                ImageUrl = "/Products_Images/Steam_Deck_OLED.png",
                BackgroundUrl = "/Products_Backgrounds/image1.png"
            },
            new Product
            {
                Id = 9,
                Name = "ASUS ROG Ally X",
                Price = 899.99m,
                CurrencyCode = "USD",
                Description = "Windows handheld gaming PC with a 120Hz display, a large battery, and access to multiple game stores.",
                ImageUrl = "/Products_Images/ROG_Ally_X.png",
                BackgroundUrl = "/Products_Backgrounds/image2.png"
            },
            new Product
            {
                Id = 10,
                Name = "Midnight Black PlayStation Portal",
                Price = 249.99m,
                CurrencyCode = "USD",
                Description = "Handheld Remote Play device that streams your PS5 games over Wi-Fi.",
                ImageUrl = "/Products_Images/PlayStation_Portal.png",
                BackgroundUrl = "/Products_Backgrounds/image3.png"
            },
            new Product
            {
                Id = 11,
                Name = "Meta Quest 3S",
                Price = 349.99m,
                CurrencyCode = "USD",
                Description = "Standalone mixed reality headset for wireless VR games, fitness, and entertainment.",
                ImageUrl = "/Products_Images/Meta_Quest_3S.png",
                BackgroundUrl = "/Products_Backgrounds/image4.png"
            },
            new Product
            {
                Id = 12,
                Name = "PlayStation VR2",
                Price = 399.99m,
                CurrencyCode = "USD",
                Description = "Virtual reality headset for PS5 with OLED displays, eye tracking, and Sense controllers.",
                ImageUrl = "/Products_Images/PlayStation_VR2.png",
                BackgroundUrl = "/Products_Backgrounds/image5.png"
            },
            new Product
            {
                Id = 13,
                Name = "DualSense Controller",
                Price = 74.99m,
                CurrencyCode = "USD",
                Description = "PlayStation 5 wireless controller with haptic feedback, adaptive triggers, and a built-in microphone.",
                ImageUrl = "/Products_Images/DualSense_Controller.png",
                BackgroundUrl = "/Products_Backgrounds/image6.png"
            },
            new Product
            {
                Id = 14,
                Name = "DualSense Edge Controller",
                Price = 199.99m,
                CurrencyCode = "USD",
                Description = "High-performance PS5 controller with remappable buttons, back buttons, and replaceable stick modules.",
                ImageUrl = "/Products_Images/DualSense_Edge.png",
                BackgroundUrl = "/Products_Backgrounds/image7.png"
            },
            new Product
            {
                Id = 15,
                Name = "DualSense® Controller - Grand Theft Auto VI Black Limited Edition",
                Price = 84.0m,
                CurrencyCode = "USD",
                Description = "Capture the energy of Vice City’s iconic nightlife with this limited-edition black DualSense® wireless controller.\r\n\r\nA shimmering, iridescent finish, textured palm leaf details, and official Grand Theft Auto VI branding come together in a design made for long nights in Vice City.",
                ImageUrl = "/Products_Images/DualSense_GTAVI_Edition_Black.png",
                BackgroundUrl = "/Products_Backgrounds/image1.png"
            },
            new Product
            {
                Id = 16,
                Name = "DualSense® Controller - Grand Theft Auto VI White Limited Edition",
                Price = 84.0m,
                CurrencyCode = "USD",
                Description = "This limited-edition white DualSense® wireless controller embodies Vice City at daybreak, from its white sands and pastel skies to all its laid-back glamour.\r\n\r\nFeaturing a shimmering iridescent finish, textured palm leaf details, and official Grand Theft Auto VI branding.",
                ImageUrl = "/Products_Images/DualSense_GTAVI_Edition_White.png",
                BackgroundUrl = "/Products_Backgrounds/image2.png"
            },
            new Product
            {
                Id = 17,
                Name = "Xbox Elite Wireless Controller Series 2",
                Price = 199.99m,
                CurrencyCode = "USD",
                Description = "Customizable controller with swappable thumbsticks, rear paddles, and adjustable triggers.",
                ImageUrl = "/Products_Images/Xbox_Elite_Series_2.png",
                BackgroundUrl = "/Products_Backgrounds/image3.png"
            },
            new Product
            {
                Id = 18,
                Name = "8BitDo Ultimate 2C Controller (Orange)",
                Price = 29.99m,
                CurrencyCode = "USD",
                Description = "Affordable wireless gamepad with Hall effect sticks and triggers.",
                ImageUrl = "/Products_Images/8BitDo_Ultimate_2C_Orange.png",
                BackgroundUrl = "/Products_Backgrounds/image4.png"
            },
            new Product
            {
                Id = 19,
                Name = "HyperX Cloud III",
                Price = 99.99m,
                CurrencyCode = "USD",
                Description = "Wired gaming headset with memory foam cushions, angled drivers, and a detachable microphone.",
                ImageUrl = "/Products_Images/HyperX_Cloud_III.png",
                BackgroundUrl = "/Products_Backgrounds/image5.png"
            },
            new Product
            {
                Id = 20,
                Name = "Razer BlackShark V2 Pro",
                Price = 199.99m,
                CurrencyCode = "USD",
                Description = "Wireless esports headset with a detachable microphone and long battery life.",
                ImageUrl = "/Products_Images/BlackShark_V2_Pro.png",
                BackgroundUrl = "/Products_Backgrounds/image6.png"
            },
            new Product
            {
                Id = 21,
                Name = "PlayStation Pulse Elite Headset",
                Price = 149.99m,
                CurrencyCode = "USD",
                Description = "Wireless gaming headset for PS5 with planar magnetic drivers and a retractable boom mic.",
                ImageUrl = "/Products_Images/Pulse_Elite.png",
                BackgroundUrl = "/Products_Backgrounds/image7.png"
            },
            new Product
            {
                Id = 22,
                Name = "SteelSeries Arctis Nova Pro Wireless",
                Price = 369.99m,
                CurrencyCode = "USD",
                Description = "Premium wireless gaming headset with noise cancellation and swappable batteries.",
                ImageUrl = "/Products_Images/Arctis_Nova_Pro.png",
                BackgroundUrl = "/Products_Backgrounds/image1.png"
            },
            new Product
            {
                Id = 23,
                Name = "Logitech G Pro X Superlight 2",
                Price = 129.99m,
                CurrencyCode = "USD",
                Description = "Ultra-light wireless gaming mouse with a high-precision sensor, built for competitive play.",
                ImageUrl = "/Products_Images/Logitech_Superlight_2.png",
                BackgroundUrl = "/Products_Backgrounds/image2.png"
            },
            new Product
            {
                Id = 24,
                Name = "Razer DeathAdder V3 Pro",
                Price = 149.99m,
                CurrencyCode = "USD",
                Description = "Lightweight ergonomic wireless mouse with a high-precision sensor for competitive play.",
                ImageUrl = "/Products_Images/DeathAdder_V3_Pro.png",
                BackgroundUrl = "/Products_Backgrounds/image3.png"
            },
            new Product
            {
                Id = 25,
                Name = "Logitech G502 X Plus",
                Price = 159.99m,
                CurrencyCode = "USD",
                Description = "Wireless gaming mouse with programmable buttons, hybrid switches, and RGB lighting.",
                ImageUrl = "/Products_Images/G502_X_Plus.png",
                BackgroundUrl = "/Products_Backgrounds/image4.png"
            },
            new Product
            {
                Id = 26,
                Name = "Razer Viper V3 Pro",
                Price = 159.99m,
                CurrencyCode = "USD",
                Description = "Ultra-light wireless esports mouse with a high-precision optical sensor.",
                ImageUrl = "/Products_Images/Viper_V3_Pro.png",
                BackgroundUrl = "/Products_Backgrounds/image5.png"
            },
            new Product
            {
                Id = 27,
                Name = "Razer BlackWidow V4 Low-profile",
                Price = 299.0m,
                CurrencyCode = "USD",
                Description = "Full-size mechanical gaming keyboard with RGB lighting, macro keys, and a wrist rest.",
                ImageUrl = "/Products_Images/Razer_BlackWidow_V4.png",
                BackgroundUrl = "/Products_Backgrounds/image6.png"
            },
            new Product
            {
                Id = 28,
                Name = "Corsair K70 RGB Pro",
                Price = 169.99m,
                CurrencyCode = "USD",
                Description = "Mechanical gaming keyboard with per-key RGB lighting and dedicated media controls.",
                ImageUrl = "/Products_Images/Corsair_K70_RGB_Pro.png",
                BackgroundUrl = "/Products_Backgrounds/image7.png"
            },
            new Product
            {
                Id = 29,
                Name = "SteelSeries Apex Pro TKL",
                Price = 189.99m,
                CurrencyCode = "USD",
                Description = "Tenkeyless gaming keyboard with adjustable actuation switches and a built-in display.",
                ImageUrl = "/Products_Images/Apex_Pro_TKL.png",
                BackgroundUrl = "/Products_Backgrounds/image1.png"
            },
            new Product
            {
                Id = 30,
                Name = "Logitech G923 Racing Wheel",
                Price = 399.99m,
                CurrencyCode = "USD",
                Description = "Racing wheel and pedal set with force feedback for driving games.",
                ImageUrl = "/Products_Images/Logitech_G923.png",
                BackgroundUrl = "/Products_Backgrounds/image2.png"
            }
            );
    }
}