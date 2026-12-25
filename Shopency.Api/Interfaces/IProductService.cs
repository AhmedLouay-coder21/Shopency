using Shopency.Api.Dtos;

namespace Shopency.Api.Interfaces
{
    public interface IProductService
    {
        Task<IReadOnlyList<ProductResponse>> GetAllProductsAsync(string? search, decimal? minPrice, decimal? maxPrice, CancellationToken cancellationToken);
        Task<ProductResponse?> GetProductByIdAsync(int id, CancellationToken cancellationToken);
        Task<IReadOnlyList<ProductResponse>> GetTopProductsAsync(CancellationToken cancellationToken);
    }
}
