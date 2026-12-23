import { useState, useEffect } from "react";
import styled from "styled-components";
import ProductCard from "../ProductCard";

const ProductsPage = styled.div`
  display: flex;
  flex-direction: column;

  background-image:
    linear-gradient(
      to right,
      rgba(0, 0, 0, 0.85) 0%,
      rgba(0, 0, 0, 0.6) 40%,
      rgba(0, 0, 0, 0) 100%
    ),
    url("/HomePage.png");

  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;

  width: 100%;
  min-height: 100vh;

  margin-top: calc(0px - var(--navbar-height));
  padding-top: var(--navbar-height);
  box-sizing: border-box;

  @media (max-width: 768px) {
    background-image:
      linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.45)), url("/HomePage.png");

    background-size: cover;
  }
`;
const PAGE_SIZE = 12;

function Products() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(products.length / PAGE_SIZE);
  const visibleProducts = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function goToPage(nextPage) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch("/api/products", {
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
    <ProductsPage>
      <h1 style={{ margin: "100px" }}>Products</h1>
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
          visibleProducts.map((product) => {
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
                description={product.description}
                image={product.imageUrl}
                background={product.backgroundUrl}
              />
            );
          })}
      </div>
      {totalPages > 1 && (
        <nav
          aria-label="Product pages"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.5rem",
            padding: "2rem",
          }}
        >
          <button disabled={page === 1} onClick={() => goToPage(page - 1)}>
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => goToPage(n)}
              aria-current={n === page ? "page" : undefined}
              style={{ fontWeight: n === page ? "bold" : "normal" }}
            >
              {n}
            </button>
          ))}

          <button disabled={page === totalPages} onClick={() => goToPage(page + 1)}>
            Next
          </button>
        </nav>
      )}
    </ProductsPage>
  );
}
export default Products;
