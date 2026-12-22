import App from "../App";
import HomePage from "./HomePage";
import Products from "./Pages/Products";

const routes = [
  {
    id: "Home",
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { id: "Products", path: "products", element: <Products /> },
    ],
  },
];

export const navLinks = [
  { id: "Home", path: "/" },
  { id: "Products", path: "/products" },
];

export default routes;
