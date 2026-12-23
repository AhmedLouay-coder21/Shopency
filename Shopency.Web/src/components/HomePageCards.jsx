import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import AirPods from "./Models/AirPods";
import PS5 from "./Models/PS5";
import XboxController from "./Models/XboxController";

const modelComponents = {
  airPods: AirPods,
  ps5: PS5,
  xboxController: XboxController,
};

export function HomePageCards() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch("/api/products/top", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Product request failed with status ${response.status}.`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("The product API returned an invalid response.");
        }

        setProducts(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError("Products could not be loaded. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "1rem",
        width: "100%",
      }}
    >
      {isLoading && (
        <p role="status" style={{ color: "white" }}>
          Loading products...
        </p>
      )}
      {error && (
        <p role="alert" style={{ color: "white" }}>
          {error}
        </p>
      )}
      {!isLoading && !error && products.length === 0 && (
        <p style={{ color: "white" }}>No products available.</p>
      )}
      {!isLoading &&
        !error &&
        products.map((product) => {
          const Model = modelComponents[product.modelKey];
          const price = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: product.currencyCode,
          }).format(product.price);

          return (
            <ProductCard
              key={product.id}
              style={{ margin: "10px" }}
              name={product.name}
              price={price}
              model={Model}
              description={product.description}
              image={product.imageUrl}
              background={product.backgroundUrl}
            />
          );
        })}
    </div>
  );
}
