import os

import requests


PRODUCT_API_URL = os.getenv("PRODUCT_API_URL", "http://localhost:5057").rstrip("/")


def _get(url, **kwargs):
    try:
        return requests.get(url, timeout=10, **kwargs)
    except requests.RequestException:
        return None


def create_request_tools(initial_cart: list[dict]):
    """Create Gemini tools with cart and actions scoped to a single request."""
    actions = []
    cart = [item.copy() for item in initial_cart]

    def add_to_cart(product_id: int, quantity: int):
        """Adds a product to the user's cart."""
        response = _get(f"{PRODUCT_API_URL}/api/products/{product_id}")
        if response is None or not response.ok:
            return "Product not found"

        product = response.json()
        actions.append({"type": "add", "product": product, "quantity": quantity})
        return product

    def remove_from_cart(product_id: int, quantity: int):
        """Removes a product from the user's cart."""
        response = _get(f"{PRODUCT_API_URL}/api/products/{product_id}")
        if response is None or not response.ok:
            return "Product not found"

        product = response.json()
        actions.append({"type": "remove", "product": product, "quantity": quantity})
        return product

    def get_top_products():
        """Returns the top products to the user."""
        response = _get(f"{PRODUCT_API_URL}/api/products/top")
        if response is None or not response.ok:
            return "Product not found"

        return response.json()

    def search_products(
        search: str = None, max_price: float = None, min_price: float = None
    ):
        """Searches products by name and/or price range. All filters are optional."""
        response = _get(
            f"{PRODUCT_API_URL}/api/products",
            params={"search": search, "minPrice": min_price, "maxPrice": max_price},
        )
        if response is None or not response.ok:
            return "Product not found"

        return response.json()

    def get_cart():
        """Returns the items currently in the user's cart."""
        return {"items": cart}

    return [add_to_cart, remove_from_cart, get_top_products, search_products, get_cart], actions
