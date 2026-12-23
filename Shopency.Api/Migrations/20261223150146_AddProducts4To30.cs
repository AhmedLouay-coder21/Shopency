using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Shopency.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddProducts4To30 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "BackgroundUrl", "CurrencyCode", "Description", "ImageUrl", "IsTopProduct", "ModelKey", "Name", "Price" },
                values: new object[,]
                {
                    { 4, "/Products_Backgrounds/image1.png", "USD", "Wireless earbuds with a compact charging case. Quick pairing, clear sound, and all-day battery with case top-ups.", "/Products_Images/Airpods.png", false, null, "Airpods", 249m },
                    { 5, "/Products_Backgrounds/image5.png", "USD", "Sony Interactive Entertainment's ninth-generation home video game console, first launched in November 2020, built around fast SSD loading, 4K gaming, ray tracing, and the tactile DualSense wireless controller.", "/Products_Images/PS5.png", false, null, "Playstation 5", 649m },
                    { 6, "/Products_Backgrounds/image2.png", "USD", "Microsoft's main gamepad for Xbox Series X|S and Xbox One, built with an asymmetric thumbstick layout, sculpted ergonomic grips, and multi-device wireless support", "/Products_Images/Xbox_SeriesX_Controller.png", false, null, "Xbox Controller", 64.99m },
                    { 7, "/Products_Backgrounds/image1.png", "USD", "Nintendo's hybrid console that plays on the TV or handheld, with a larger screen and detachable magnetic Joy-Con 2 controllers.", "/Products_Images/Nintendo_Switch_2.png", false, null, "Nintendo Switch 2", 449.99m },
                    { 8, "/Products_Backgrounds/image5.png", "USD", "PlayStation 5 wireless controller with haptic feedback, adaptive triggers, and a built-in microphone.", "/Products_Images/DualSense_Controller.png", false, null, "DualSense Controller", 74.99m },
                    { 9, "/Products_Backgrounds/image2.png", "USD", "Valve's handheld gaming PC with an HDR OLED screen, full-size controls, and access to your Steam library.", "/Products_Images/Steam_Deck_OLED.png", false, null, "Steam Deck OLED", 789.00m },
                    { 10, "/Products_Backgrounds/image1.png", "USD", "Ultra-light wireless gaming mouse with a high-precision sensor, built for competitive play.", "/Products_Images/Logitech_Superlight_2.png", false, null, "Logitech G Pro X Superlight 2", 129.99m },
                    { 11, "/Products_Backgrounds/image5.png", "USD", "Full-size mechanical gaming keyboard with RGB lighting, macro keys, and a wrist rest.", "/Products_Images/Razer_BlackWidow_V4.png", false, null, "Razer BlackWidow V4 Low-profile", 299.0m },
                    { 12, "/Products_Backgrounds/image2.png", "USD", "Wired gaming headset with memory foam cushions, angled drivers, and a detachable microphone.", "/Products_Images/HyperX_Cloud_III.png", false, null, "HyperX Cloud III", 99.99m },
                    { 13, "/Products_Backgrounds/image2.png", "USD", "Capture the energy of Vice City’s iconic nightlife with this limited-edition black DualSense® wireless controller.\r\n\r\nA shimmering, iridescent finish, textured palm leaf details, and official Grand Theft Auto VI branding come together in a design made for long nights in Vice City.", "/Products_Images/DualSense_GTAVI_Edition_Black.png", false, null, "DualSense® Controller - Grand Theft Auto VI Black Limited Edition", 84.0m },
                    { 14, "/Products_Backgrounds/image2.png", "USD", "This limited-edition white DualSense® wireless controller embodies Vice City at daybreak, from its white sands and pastel skies to all its laid-back glamour.\r\n\r\nFeaturing a shimmering iridescent finish, textured palm leaf details, and official Grand Theft Auto VI branding.", "/Products_Images/DualSense_GTAVI_Edition_White.png", false, null, "DualSense® Controller - Grand Theft Auto VI White Limited Edition", 84.0m },
                    { 15, "/Products_Backgrounds/image1.png", "USD", "Nintendo hybrid console with a vivid 7-inch OLED screen, a wide adjustable stand, and handheld or TV play.", "/Products_Images/Nintendo_Switch_OLED.png", false, null, "Nintendo Switch OLED", 349.99m },
                    { 16, "/Products_Backgrounds/image2.png", "USD", "Microsoft's high-performance home console with fast SSD loading, 4K gaming, and Quick Resume.", "/Products_Images/Xbox_Series_X.png", false, null, "Xbox Series X", 649.99m },
                    { 17, "/Products_Backgrounds/image5.png", "USD", "Standalone mixed reality headset for wireless VR games, fitness, and entertainment.", "/Products_Images/Meta_Quest_3S.png", false, null, "Meta Quest 3S", 349.99m },
                    { 18, "/Products_Backgrounds/image2.png", "USD", "Windows handheld gaming PC with a 120Hz display, a large battery, and access to multiple game stores.", "/Products_Images/ROG_Ally_X.png", false, null, "ASUS ROG Ally X", 899.99m },
                    { 19, "/Products_Backgrounds/image1.png", "USD", "Wireless esports headset with a detachable microphone and long battery life.", "/Products_Images/BlackShark_V2_Pro.png", false, null, "Razer BlackShark V2 Pro", 199.99m },
                    { 20, "/Products_Backgrounds/image5.png", "USD", "Wireless gaming headset for PS5 with planar magnetic drivers and a retractable boom mic.", "/Products_Images/Pulse_Elite.png", false, null, "PlayStation Pulse Elite Headset", 149.99m },
                    { 21, "/Products_Backgrounds/image2.png", "USD", "Premium wireless gaming headset with noise cancellation and swappable batteries.", "/Products_Images/Arctis_Nova_Pro.png", false, null, "SteelSeries Arctis Nova Pro Wireless", 369.99m },
                    { 22, "/Products_Backgrounds/image1.png", "USD", "Lightweight ergonomic wireless mouse with a high-precision sensor for competitive play.", "/Products_Images/DeathAdder_V3_Pro.png", false, null, "Razer DeathAdder V3 Pro", 149.99m },
                    { 23, "/Products_Backgrounds/image5.png", "USD", "Wireless gaming mouse with programmable buttons, hybrid switches, and RGB lighting.", "/Products_Images/G502_X_Plus.png", false, null, "Logitech G502 X Plus", 159.99m },
                    { 24, "/Products_Backgrounds/image2.png", "USD", "Mechanical gaming keyboard with per-key RGB lighting and dedicated media controls.", "/Products_Images/Corsair_K70_RGB_Pro.png", false, null, "Corsair K70 RGB Pro", 169.99m },
                    { 25, "/Products_Backgrounds/image1.png", "USD", "Tenkeyless gaming keyboard with adjustable actuation switches and a built-in display.", "/Products_Images/Apex_Pro_TKL.png", false, null, "SteelSeries Apex Pro TKL", 189.99m },
                    { 26, "/Products_Backgrounds/image5.png", "USD", "Customizable controller with swappable thumbsticks, rear paddles, and adjustable triggers.", "/Products_Images/Xbox_Elite_Series_2.png", false, null, "Xbox Elite Wireless Controller Series 2", 179.99m },
                    { 27, "/Products_Backgrounds/image2.png", "USD", "High-performance PS5 controller with remappable buttons, back buttons, and replaceable stick modules.", "/Products_Images/DualSense_Edge.png", false, null, "DualSense Edge Controller", 199.99m },
                    { 28, "/Products_Backgrounds/image1.png", "USD", "Handheld Remote Play device that streams your PS5 games over Wi-Fi.", "/Products_Images/PlayStation_Portal.png", false, null, "Midnight Black PlayStation Portal", 219.99m },
                    { 29, "/Products_Backgrounds/image5.png", "USD", "Racing wheel and pedal set with force feedback for driving games.", "/Products_Images/Logitech_G923.png", false, null, "Logitech G923 Racing Wheel", 399.99m },
                    { 30, "/Products_Backgrounds/image2.png", "USD", "Affordable wireless gamepad with Hall effect sticks and triggers.", "/Products_Images/8BitDo_Ultimate_2C_Orange.png", false, null, "8BitDo Ultimate 2C Controller (Orange)", 29.99m }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 15);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 16);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 17);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 18);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 19);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 20);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 21);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 22);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 23);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 24);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 25);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 26);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 27);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 28);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 29);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 30);
        }
    }
}
