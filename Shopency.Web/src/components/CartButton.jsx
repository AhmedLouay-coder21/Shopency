import { FaCartPlus } from "react-icons/fa";
import styled from "styled-components";
import { useCart } from "./CartContext";

const CartButtonBase = styled.button.attrs({ type: "button" })`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 1.1rem;
  font: inherit;
  font-size: 0.9rem;
  max-height: 60px;
  min-width: 150px;
  line-height: 1;
  color: #fb85db;
  background: rgba(12, 9, 21, 0.35);
  border: 1px solid #fb85db;
  border-radius: 5px;
  cursor: pointer;
  transition:
    background 0.2s,
    box-shadow 0.2s,
    transform 0.1s;

  &:hover {
    background: rgba(247, 57, 197, 0.25);
    box-shadow: 0 0 14px rgba(247, 57, 197, 0.6);
  }
  &:active {
    transform: scale(0.97);
  }
  &:focus-visible {
    outline: 2px solid #f739c5;
    outline-offset: 2px;
  }
  svg {
    flex-shrink: 0;
  }
`;

export function CartButton({ children = "Add to cart", ...props }) {
  const { setCartItemsCount } = useCart();

  function handleAddToCart() {
    setCartItemsCount((prev) => prev + 1);
  }
  return (
    <CartButtonBase onClick={handleAddToCart} {...props}>
      <FaCartPlus style={{ color: "#fb85db" }} />
      {children}
    </CartButtonBase>
  );
}
