using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Shopency.Api.Migrations
{
    /// <inheritdoc />
    public partial class ReplaceDuplicateProducts : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1,
                column: "ImageUrl",
                value: "/Products_Images/Airpods.png");

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "ImageUrl", "Price" },
                values: new object[] { "/Products_Images/PS5.png", 649.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3,
                column: "ImageUrl",
                value: "/Products_Images/Xbox_SeriesX_Controller.png");

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Microsoft's high-performance home console with fast SSD loading, 4K gaming, and Quick Resume.", "/Products_Images/Xbox_Series_X.png", "Xbox Series X", 799.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 5,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Compact all-digital Xbox console with fast SSD loading and Quick Resume.", "/Products_Images/Xbox_Series_S.png", "Xbox Series S", 499.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 6,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Nintendo's hybrid console that plays on the TV or handheld, with a larger screen and detachable magnetic Joy-Con 2 controllers.", "/Products_Images/Nintendo_Switch_2.png", "Nintendo Switch 2", 499.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 7,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Nintendo hybrid console with a vivid 7-inch OLED screen, a wide adjustable stand, and handheld or TV play.", "/Products_Images/Nintendo_Switch_OLED.png", "Nintendo Switch OLED", 399.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 8,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Valve's handheld gaming PC with an HDR OLED screen, full-size controls, and access to your Steam library.", "/Products_Images/Steam_Deck_OLED.png", "Steam Deck OLED", 789.00m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 9,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Windows handheld gaming PC with a 120Hz display, a large battery, and access to multiple game stores.", "/Products_Images/ROG_Ally_X.png", "ASUS ROG Ally X", 899.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 10,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Handheld Remote Play device that streams your PS5 games over Wi-Fi.", "/Products_Images/PlayStation_Portal.png", "Midnight Black PlayStation Portal", 249.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 11,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Standalone mixed reality headset for wireless VR games, fitness, and entertainment.", "/Products_Images/Meta_Quest_3S.png", "Meta Quest 3S", 349.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 12,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Virtual reality headset for PS5 with OLED displays, eye tracking, and Sense controllers.", "/Products_Images/PlayStation_VR2.png", "PlayStation VR2", 399.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 13,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "PlayStation 5 wireless controller with haptic feedback, adaptive triggers, and a built-in microphone.", "/Products_Images/DualSense_Controller.png", "DualSense Controller", 74.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 14,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "High-performance PS5 controller with remappable buttons, back buttons, and replaceable stick modules.", "/Products_Images/DualSense_Edge.png", "DualSense Edge Controller", 199.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 15,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Capture the energy of Vice City’s iconic nightlife with this limited-edition black DualSense® wireless controller.\r\n\r\nA shimmering, iridescent finish, textured palm leaf details, and official Grand Theft Auto VI branding come together in a design made for long nights in Vice City.", "/Products_Images/DualSense_GTAVI_Edition_Black.png", "DualSense® Controller - Grand Theft Auto VI Black Limited Edition", 84.0m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 16,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "This limited-edition white DualSense® wireless controller embodies Vice City at daybreak, from its white sands and pastel skies to all its laid-back glamour.\r\n\r\nFeaturing a shimmering iridescent finish, textured palm leaf details, and official Grand Theft Auto VI branding.", "/Products_Images/DualSense_GTAVI_Edition_White.png", "DualSense® Controller - Grand Theft Auto VI White Limited Edition", 84.0m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 17,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Customizable controller with swappable thumbsticks, rear paddles, and adjustable triggers.", "/Products_Images/Xbox_Elite_Series_2.png", "Xbox Elite Wireless Controller Series 2", 199.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 18,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Affordable wireless gamepad with Hall effect sticks and triggers.", "/Products_Images/8BitDo_Ultimate_2C_Orange.png", "8BitDo Ultimate 2C Controller (Orange)", 29.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 19,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Wired gaming headset with memory foam cushions, angled drivers, and a detachable microphone.", "/Products_Images/HyperX_Cloud_III.png", "HyperX Cloud III", 99.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 20,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Wireless esports headset with a detachable microphone and long battery life.", "/Products_Images/BlackShark_V2_Pro.png", "Razer BlackShark V2 Pro", 199.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 21,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Wireless gaming headset for PS5 with planar magnetic drivers and a retractable boom mic.", "/Products_Images/Pulse_Elite.png", "PlayStation Pulse Elite Headset", 149.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 22,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Premium wireless gaming headset with noise cancellation and swappable batteries.", "/Products_Images/Arctis_Nova_Pro.png", "SteelSeries Arctis Nova Pro Wireless", 369.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 23,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Ultra-light wireless gaming mouse with a high-precision sensor, built for competitive play.", "/Products_Images/Logitech_Superlight_2.png", "Logitech G Pro X Superlight 2", 129.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 24,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Lightweight ergonomic wireless mouse with a high-precision sensor for competitive play.", "/Products_Images/DeathAdder_V3_Pro.png", "Razer DeathAdder V3 Pro", 149.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 25,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Wireless gaming mouse with programmable buttons, hybrid switches, and RGB lighting.", "/Products_Images/G502_X_Plus.png", "Logitech G502 X Plus", 159.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 26,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Ultra-light wireless esports mouse with a high-precision optical sensor.", "/Products_Images/Viper_V3_Pro.png", "Razer Viper V3 Pro", 159.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 27,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Full-size mechanical gaming keyboard with RGB lighting, macro keys, and a wrist rest.", "/Products_Images/Razer_BlackWidow_V4.png", "Razer BlackWidow V4 Low-profile", 299.0m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 28,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Mechanical gaming keyboard with per-key RGB lighting and dedicated media controls.", "/Products_Images/Corsair_K70_RGB_Pro.png", "Corsair K70 RGB Pro", 169.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 29,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Tenkeyless gaming keyboard with adjustable actuation switches and a built-in display.", "/Products_Images/Apex_Pro_TKL.png", "SteelSeries Apex Pro TKL", 189.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 30,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Racing wheel and pedal set with force feedback for driving games.", "/Products_Images/Logitech_G923.png", "Logitech G923 Racing Wheel", 399.99m });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1,
                column: "ImageUrl",
                value: null);

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "ImageUrl", "Price" },
                values: new object[] { null, 649m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3,
                column: "ImageUrl",
                value: null);

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Wireless earbuds with a compact charging case. Quick pairing, clear sound, and all-day battery with case top-ups.", "/Products_Images/Airpods.png", "Airpods", 249m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 5,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Sony Interactive Entertainment's ninth-generation home video game console, first launched in November 2020, built around fast SSD loading, 4K gaming, ray tracing, and the tactile DualSense wireless controller.", "/Products_Images/PS5.png", "Playstation 5", 649m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 6,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Microsoft's main gamepad for Xbox Series X|S and Xbox One, built with an asymmetric thumbstick layout, sculpted ergonomic grips, and multi-device wireless support", "/Products_Images/Xbox_SeriesX_Controller.png", "Xbox Controller", 64.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 7,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Nintendo's hybrid console that plays on the TV or handheld, with a larger screen and detachable magnetic Joy-Con 2 controllers.", "/Products_Images/Nintendo_Switch_2.png", "Nintendo Switch 2", 449.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 8,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "PlayStation 5 wireless controller with haptic feedback, adaptive triggers, and a built-in microphone.", "/Products_Images/DualSense_Controller.png", "DualSense Controller", 74.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 9,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Valve's handheld gaming PC with an HDR OLED screen, full-size controls, and access to your Steam library.", "/Products_Images/Steam_Deck_OLED.png", "Steam Deck OLED", 789.00m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 10,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Ultra-light wireless gaming mouse with a high-precision sensor, built for competitive play.", "/Products_Images/Logitech_Superlight_2.png", "Logitech G Pro X Superlight 2", 129.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 11,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Full-size mechanical gaming keyboard with RGB lighting, macro keys, and a wrist rest.", "/Products_Images/Razer_BlackWidow_V4.png", "Razer BlackWidow V4 Low-profile", 299.0m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 12,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Wired gaming headset with memory foam cushions, angled drivers, and a detachable microphone.", "/Products_Images/HyperX_Cloud_III.png", "HyperX Cloud III", 99.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 13,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Capture the energy of Vice City’s iconic nightlife with this limited-edition black DualSense® wireless controller.\r\n\r\nA shimmering, iridescent finish, textured palm leaf details, and official Grand Theft Auto VI branding come together in a design made for long nights in Vice City.", "/Products_Images/DualSense_GTAVI_Edition_Black.png", "DualSense® Controller - Grand Theft Auto VI Black Limited Edition", 84.0m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 14,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "This limited-edition white DualSense® wireless controller embodies Vice City at daybreak, from its white sands and pastel skies to all its laid-back glamour.\r\n\r\nFeaturing a shimmering iridescent finish, textured palm leaf details, and official Grand Theft Auto VI branding.", "/Products_Images/DualSense_GTAVI_Edition_White.png", "DualSense® Controller - Grand Theft Auto VI White Limited Edition", 84.0m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 15,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Nintendo hybrid console with a vivid 7-inch OLED screen, a wide adjustable stand, and handheld or TV play.", "/Products_Images/Nintendo_Switch_OLED.png", "Nintendo Switch OLED", 349.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 16,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Microsoft's high-performance home console with fast SSD loading, 4K gaming, and Quick Resume.", "/Products_Images/Xbox_Series_X.png", "Xbox Series X", 649.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 17,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Standalone mixed reality headset for wireless VR games, fitness, and entertainment.", "/Products_Images/Meta_Quest_3S.png", "Meta Quest 3S", 349.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 18,
                columns: new[] { "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "Windows handheld gaming PC with a 120Hz display, a large battery, and access to multiple game stores.", "/Products_Images/ROG_Ally_X.png", "ASUS ROG Ally X", 899.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 19,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Wireless esports headset with a detachable microphone and long battery life.", "/Products_Images/BlackShark_V2_Pro.png", "Razer BlackShark V2 Pro", 199.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 20,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Wireless gaming headset for PS5 with planar magnetic drivers and a retractable boom mic.", "/Products_Images/Pulse_Elite.png", "PlayStation Pulse Elite Headset", 149.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 21,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Premium wireless gaming headset with noise cancellation and swappable batteries.", "/Products_Images/Arctis_Nova_Pro.png", "SteelSeries Arctis Nova Pro Wireless", 369.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 22,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Lightweight ergonomic wireless mouse with a high-precision sensor for competitive play.", "/Products_Images/DeathAdder_V3_Pro.png", "Razer DeathAdder V3 Pro", 149.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 23,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Wireless gaming mouse with programmable buttons, hybrid switches, and RGB lighting.", "/Products_Images/G502_X_Plus.png", "Logitech G502 X Plus", 159.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 24,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Mechanical gaming keyboard with per-key RGB lighting and dedicated media controls.", "/Products_Images/Corsair_K70_RGB_Pro.png", "Corsair K70 RGB Pro", 169.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 25,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Tenkeyless gaming keyboard with adjustable actuation switches and a built-in display.", "/Products_Images/Apex_Pro_TKL.png", "SteelSeries Apex Pro TKL", 189.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 26,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Customizable controller with swappable thumbsticks, rear paddles, and adjustable triggers.", "/Products_Images/Xbox_Elite_Series_2.png", "Xbox Elite Wireless Controller Series 2", 179.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 27,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "High-performance PS5 controller with remappable buttons, back buttons, and replaceable stick modules.", "/Products_Images/DualSense_Edge.png", "DualSense Edge Controller", 199.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 28,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image1.png", "Handheld Remote Play device that streams your PS5 games over Wi-Fi.", "/Products_Images/PlayStation_Portal.png", "Midnight Black PlayStation Portal", 219.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 29,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image5.png", "Racing wheel and pedal set with force feedback for driving games.", "/Products_Images/Logitech_G923.png", "Logitech G923 Racing Wheel", 399.99m });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 30,
                columns: new[] { "BackgroundUrl", "Description", "ImageUrl", "Name", "Price" },
                values: new object[] { "/Products_Backgrounds/image2.png", "Affordable wireless gamepad with Hall effect sticks and triggers.", "/Products_Images/8BitDo_Ultimate_2C_Orange.png", "8BitDo Ultimate 2C Controller (Orange)", 29.99m });
        }
    }
}
