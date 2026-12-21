namespace Shopency.Api.Dtos;

/// <summary>Represents a product returned by the API.</summary>
public sealed record ProductResponse(
    int Id,
    string? Name,
    int Price,
    string? Description,
    string? ImageUrl);
