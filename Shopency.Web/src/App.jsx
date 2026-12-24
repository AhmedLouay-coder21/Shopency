import { Outlet } from "react-router";
import styled from "styled-components";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { CartContext } from "./components/CartContext";
import { useState } from "react";
import { useEffect } from "react";
import { ToastProvider } from "./components/Toast";

const AppLayout = styled.div`
  --navbar-height: 80px;

  @media (max-width: 768px) {
    --navbar-height: 64px;
  }
`;

const UseLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};

function App() {
  const [cartItemsCount, setCartItemsCount] = UseLocalStorage("cartItemsCount", 0);
  const [cartItems, setCartItems] = UseLocalStorage("cartItems", []);
  return (
    <CartContext.Provider
      value={{
        cartItemsCount,
        setCartItemsCount,
        cartItems,
        setCartItems,
      }}
    >
      <ToastProvider>
        <AppLayout>
          <NavBar location={location} />
          <Outlet />
          <Footer />
        </AppLayout>
      </ToastProvider>
    </CartContext.Provider>
  );
}

export default App;
