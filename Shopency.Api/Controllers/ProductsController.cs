using Microsoft.AspNetCore.Mvc;
using Shopency.Api.Dtos;
using Shopency.Api.Interfaces;

namespace Shopency.Api.Controllers
{
    [Route("api/products")]
    [ApiController]
    public sealed class ProductsController : ControllerBase
    {
        private readonly IProductService _productService;

        public ProductsController(IProductService productService)
        {
            _productService = productService;
        }

        [HttpGet]
        [ProducesResponseType(typeof(IReadOnlyList<ProductResponse>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IReadOnlyList<ProductResponse>>> GetAllProducts(
            string? search, decimal? minPrice, decimal? maxPrice, CancellationToken cancellationToken)
        {
            var products = await _productService.GetAllProductsAsync(search, minPrice, maxPrice, cancellationToken);
            return Ok(products);
        }

        [HttpGet("{id:int}")]
        [ProducesResponseType(typeof(ProductResponse), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<ProductResponse>> GetProductById(
            int id,
            CancellationToken cancellationToken)
        {
            var product = await _productService.GetProductByIdAsync(id, cancellationToken);
            if (product is null)
            {
                return NotFound();
            }

            return Ok(product);
        }
        [HttpGet("top")]
        [ProducesResponseType(typeof(IReadOnlyList<ProductResponse>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IReadOnlyList<ProductResponse>>> GetTopProducts(
            CancellationToken cancellationToken)
        {
            var products = await _productService.GetTopProductsAsync(cancellationToken);
            return Ok(products);
        }
    }
}
