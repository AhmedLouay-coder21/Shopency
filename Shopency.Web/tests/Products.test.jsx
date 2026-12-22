// @vitest-environment jsdom
import { beforeAll, afterAll, afterEach, test, expect } from "vite-plus/test";

import * as matchers from "@testing-library/jest-dom/matchers";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import App from "../src/App";

expect.extend(matchers);

const server = setupServer(
  http.get("/api/products", () => {
    return HttpResponse.json([
      {
        id: 1,
        name: "TestProduct1",
        price: 500,
        currencyCode: "USD",
        description: "This is test product number 1 that should be in the products page",
        backgroundUrl: "/test1",
        imageUrl: "/test2",
        modelKey: "",
      },
      {
        id: 2,
        name: "TestProduct2",
        price: 10,
        currencyCode: "USD",
        description: "This is test product number 2 that should be in the products page",
        backgroundUrl: "/test2",
        imageUrl: "/test2",
        modelKey: "",
      },
    ]);
  }),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test("loads products when navigating to the Products page", async () => {
  const user = userEvent.setup();

  render(<App />);

  expect(screen.getByRole("heading", { name: /shop with ease!/i })).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: /^products$/i }));

  expect(await screen.findByRole("heading", { name: /^products$/i })).toBeInTheDocument();

  expect(screen.queryByRole("heading", { name: /shop with ease!/i })).not.toBeInTheDocument();

  expect(await screen.findByText("TestProduct1")).toBeInTheDocument();
  expect(await screen.findByText("TestProduct2")).toBeInTheDocument();
});
