import App from "./App";
import HomePage from "./Pages/HomePage";
import Products from "./Pages/Products";
import ProductDetail from "./Pages/ProductDetail";

const routes = [
  {
    id: "Home",
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { id: "Products", path: "products", element: <Products /> },
      { path: "products/:productId", element: <ProductDetail /> },
    ],
  },
];

export const navLinks = [
  { id: "Home", path: "/" },
  { id: "Products", path: "/products" },
];

export default routes;
