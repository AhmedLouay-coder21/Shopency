import ProductCard from "./ProductCard";
import AirPods from "./Models/AirPods";
import PS5 from "./Models/PS5";
import XboxController from "./Models/XboxController";
import { useProducts } from "../hooks/useProducts";

export const modelComponents = {
  airPods: AirPods,
  ps5: PS5,
  xboxController: XboxController,
};

export function HomePageCards() {
  const { products, isLoading, error } = useProducts("/api/products/top");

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
              id={product.id}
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
