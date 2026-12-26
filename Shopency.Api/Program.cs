using Microsoft.EntityFrameworkCore;
using Shopency.Api.Data;
using Shopency.Api.Interfaces;
using Shopency.Api.Services;


namespace Shopency.Api
{
    public class Program
    {
        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            builder.Services.AddControllers();
            builder.Services.AddOpenApi();
            builder.Services.AddProblemDetails();

            var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
            builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
                policy.SetIsOriginAllowed(origin =>
                        allowedOrigins.Contains(origin) ||
                        (Uri.TryCreate(origin, UriKind.Absolute, out var uri) &&
                         uri.Host.EndsWith(".vercel.app", StringComparison.OrdinalIgnoreCase)))
                    .AllowAnyHeader()
                    .AllowAnyMethod()));

            var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
            if (string.IsNullOrWhiteSpace(connectionString))
            {
                throw new InvalidOperationException(
                    "Connection string 'DefaultConnection' is missing. Set the ConnectionStrings__DefaultConnection environment variable.");
            }

            if (builder.Environment.IsProduction() &&
                connectionString.Contains("(localdb)", StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidOperationException(
                    "Production is using the development LocalDB connection string. Set ConnectionStrings__DefaultConnection to the hosted database connection string.");
            }

            builder.Services.AddDbContext<ShopencyContext>(options =>
                options.UseSqlServer(connectionString, sql => sql.EnableRetryOnFailure()));

            builder.Services.AddScoped<IProductService, ProductService>();

            var app = builder.Build();

            if (app.Environment.IsProduction())
            {
                await using var scope = app.Services.CreateAsyncScope();
                var db = scope.ServiceProvider.GetRequiredService<ShopencyContext>();
                await db.Database.MigrateAsync();
            }

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }

            app.UseExceptionHandler();
            app.UseStatusCodePages();
            app.UseCors();

            app.UseAuthorization();

            app.MapControllers();
            app.MapGet("/", () => Results.Ok(new { status = "ok" }));

            await app.RunAsync();
        }
    }
}
