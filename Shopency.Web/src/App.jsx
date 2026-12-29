import { Outlet } from "react-router";
import styled from "styled-components";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { CartContext } from "./features/cart/CartContext";
import { ToastProvider } from "./components/Toast";
import useLocalStorage from "./hooks/useLocalStorage";

const AppLayout = styled.div`
  --navbar-height: 80px;

  @media (max-width: 768px) {
    --navbar-height: 64px;
  }

  @media (max-width: 600px) {
    --navbar-height: 104px;
  }
`;

function App() {
  const [cartItems, setCartItems] = useLocalStorage("cartItems", []);
  return (
    <CartContext.Provider
      value={{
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
