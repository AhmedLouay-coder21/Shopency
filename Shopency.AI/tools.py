import os

import requests

actions = []
cart = []
PRODUCT_API_URL = os.getenv("PRODUCT_API_URL", "http://localhost:5057").rstrip("/")

def add_to_cart(product_id: int, quantity: int):
    """Adds a product to the user's cart."""
    response = requests.get(f'{PRODUCT_API_URL}/api/products/{product_id}')

    if not response.ok:
        return "Product not found"

    actions.append({"type": "add", "product": response.json(), "quantity": quantity})
    return response.json()

def remove_from_cart(product_id: int, quantity: int):
    """Removes a product from the user's cart."""
    response = requests.get(f'{PRODUCT_API_URL}/api/products/{product_id}')

    if not response.ok:
        return "Product not found"

    actions.append({"type": "remove", "product": response.json(), "quantity": quantity})
    return response.json()

def get_top_products():
    """Returns the top products to the user."""
    response = requests.get(f'{PRODUCT_API_URL}/api/products/top')

    if not response.ok:
        return "Product not found"

    return response.json()

def search_products(search: str = None, max_price: float = None, min_price : float = None):
    """Searches products by name and/or price range. All filters are optional; with none, returns all products."""
    response = requests.get(f'{PRODUCT_API_URL}/api/products', 
    params={"search": search, "minPrice": min_price, "maxPrice": max_price},
    )

    if not response.ok:
        return "Product not found"

    return response.json()

def get_cart():
    """Returns the items currently in the user's cart."""
    return {"items": cart}
