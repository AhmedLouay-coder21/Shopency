namespace Shopency.Api.Dtos;

/// <summary>Represents a product returned by the API.</summary>
public sealed record ProductResponse(
    int Id,
    string? Name,
    decimal Price,
    string CurrencyCode,
    string? Description,
    string? ImageUrl,
    string? BackgroundUrl,
    string? ModelKey);
