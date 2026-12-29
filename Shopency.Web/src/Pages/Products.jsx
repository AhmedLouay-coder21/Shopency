import { useState } from "react";
import styled from "styled-components";
import ProductCard from "../features/products/ProductCard";
import Pagination from "../components/Pagination";
import { useProducts } from "../features/products/useProducts";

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
    url("/ProductsPage.png");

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
const PAGE_SIZE = 8;

function Products() {
  const { products, isLoading, error } = useProducts("/api/products");
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(products.length / PAGE_SIZE);
  const visibleProducts = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function goToPage(nextPage) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <ProductsPage>
      <h1
        style={{
          margin: "60px 100px",
          color: "#f739c5",
          textShadow: "rgb(247, 57, 197) 0px 0px 6px, rgb(247, 57, 197) 0px 0px 14px",
        }}
      >
        Products
      </h1>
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
                id={product.id}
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
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={goToPage}
        label="Product pages"
      />
    </ProductsPage>
  );
}
export default Products;
