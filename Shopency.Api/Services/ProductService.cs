using Microsoft.EntityFrameworkCore;
using Shopency.Api.Data;
using Shopency.Api.Dtos;
using Shopency.Api.Interfaces;

namespace Shopency.Api.Services
{
    public sealed class ProductService : IProductService
    {
        private readonly ShopencyContext _context;

        public ProductService(ShopencyContext context)
        {
            _context = context;
        }

        public async Task<IReadOnlyList<ProductResponse>> GetAllProductsAsync(
            CancellationToken cancellationToken)
        {
            return await _context.Products
                .AsNoTracking()
                .Select(product => new ProductResponse(
                    product.Id,
                    product.Name,
                    product.Price,
                    product.CurrencyCode,
                    product.Description,
                    product.ImageUrl,
                    product.BackgroundUrl,
                    product.ModelKey))
                .ToListAsync(cancellationToken);
        }

        public Task<ProductResponse?> GetProductByIdAsync(int id, CancellationToken cancellationToken)
        {
            return _context.Products
                .AsNoTracking()
                .Where(product => product.Id == id)
                .Select(product => new ProductResponse(
                    product.Id,
                    product.Name,
                    product.Price,
                    product.CurrencyCode,
                    product.Description,
                    product.ImageUrl,
                    product.BackgroundUrl,
                    product.ModelKey))
                .FirstOrDefaultAsync(cancellationToken);
        }
        public async Task<IReadOnlyList<ProductResponse>> GetTopProductsAsync(
            CancellationToken cancellationToken)
        {
            return await _context.Products
                .AsNoTracking()
                .Where(product => product.IsTopProduct)
                .OrderBy(product => product.Id)
                .Take(3)
                .Select(product => new ProductResponse(
                    product.Id,
                    product.Name,
                    product.Price,
                    product.CurrencyCode,
                    product.Description,
                    product.ImageUrl,
                    product.BackgroundUrl,
                    product.ModelKey))
                .ToListAsync(cancellationToken);
        }
    }
}
