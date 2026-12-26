// @vitest-environment jsdom
import { beforeAll, afterAll, afterEach, test, expect } from "vite-plus/test";

import * as matchers from "@testing-library/jest-dom/matchers";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { MemoryRouter, Route, Routes } from "react-router";
import ProductDetail from "../src/components/Pages/ProductDetail";
import App from "../src/App";
import HomePage from "../src/components/HomePage";

expect.extend(matchers);

const server = setupServer(
  // Fetch all products in products page
  http.get("/api/products", () => {
    return HttpResponse.json([
      {
        id: 1,
        name: "TestProduct1",
        price: 500,
        currencyCode: "USD",
        description: "This is a test product.",
        backgroundUrl: "/test1",
        imageUrl: "/test2",
        modelKey: "",
      },
    ]);
  }),
  http.get("/api/products/top", () => {
    return HttpResponse.json([
      {
        id: 1,
        name: "TestProduct1",
        price: 500,
        currencyCode: "USD",
        description: "This is a test product.",
        backgroundUrl: "/test1",
        imageUrl: "/test2",
        modelKey: "",
      },
    ]);
  }),

  // Fetch a single product in ProductDetails page
  http.get("/api/products/:productId", ({ params }) => {
    return HttpResponse.json({
      id: Number(params.productId),
      name: "TestProduct1",
      price: 500,
      currencyCode: "USD",
      description: "This is a test product.",
      backgroundUrl: "/test1",
      imageUrl: "/test2",
      modelKey: "",
    });
  }),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test("navigates from Homepage to a product detail page directly", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

  // Wait for the homepage product card to load
  const productLinks = await screen.findAllByRole("link", {
    name: /TestProduct1/i,
  });

  await user.click(productLinks[0]);

  // Verify product detail page
  expect(await screen.findByRole("heading", { name: "TestProduct1" })).toBeInTheDocument();

  expect(screen.getByText("$500.00")).toBeInTheDocument();
});
