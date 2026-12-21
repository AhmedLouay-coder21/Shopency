using Shopency.Api.Models;
using Microsoft.EntityFrameworkCore;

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
        }

        public DbSet<Product> Products { get; set; }
    }
}