namespace Shopency.Api.Dtos;

public sealed record ProductResponse(
    int Id,
    string? Name,
    decimal Price,
    string CurrencyCode,
    string? Description,
    string? ImageUrl,
    string? BackgroundUrl,
    string? ModelKey);
