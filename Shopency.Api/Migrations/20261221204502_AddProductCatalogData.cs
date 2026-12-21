using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Shopency.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddProductCatalogData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<decimal>(
                name: "Price",
                table: "Products",
                type: "decimal(10,2)",
                precision: 10,
                scale: 2,
                nullable: false,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.AddColumn<string>(
                name: "BackgroundUrl",
                table: "Products",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "CurrencyCode",
                table: "Products",
                type: "nvarchar(3)",
                maxLength: 3,
                nullable: false,
                defaultValue: "USD");

            migrationBuilder.AddColumn<string>(
                name: "ModelKey",
                table: "Products",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "BackgroundUrl", "CurrencyCode", "Description", "ImageUrl", "ModelKey", "Name", "Price" },
                values: new object[,]
                {
                    { 1, "/Products_Backgrounds/image1.png", "USD", "Wireless earbuds with a compact charging case. Quick pairing, clear sound, and all-day battery with case top-ups.", null, "airPods", "Airpods", 249m },
                    { 2, "/Products_Backgrounds/image5.png", "USD", "Sony Interactive Entertainment's ninth-generation home video game console, first launched in November 2020, built around fast SSD loading, 4K gaming, ray tracing, and the tactile DualSense wireless controller.", null, "ps5", "Playstation 5", 649m },
                    { 3, "/Products_Backgrounds/image2.png", "USD", "Microsoft's main gamepad for Xbox Series X|S and Xbox One, built with an asymmetric thumbstick layout, sculpted ergonomic grips, and multi-device wireless support", null, "xboxController", "Xbox Controller", 64.99m }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DropColumn(
                name: "BackgroundUrl",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "CurrencyCode",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "ModelKey",
                table: "Products");

            migrationBuilder.AlterColumn<int>(
                name: "Price",
                table: "Products",
                type: "int",
                nullable: false,
                oldClrType: typeof(decimal),
                oldType: "decimal(10,2)",
                oldPrecision: 10,
                oldScale: 2);
        }
    }
}
