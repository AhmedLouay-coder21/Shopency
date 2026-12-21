using Shopency.Api.Models;
using Microsoft.EntityFrameworkCore;
using Shopency.Api.Data.Configurations;

namespace Shopency.Api.Data
{
    public class ShopencyContext : DbContext
    {
        public ShopencyContext(DbContextOptions<ShopencyContext> options)
            : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new ProductConfiguration());
        }

        public DbSet<Product> Products { get; set; }
    }
}