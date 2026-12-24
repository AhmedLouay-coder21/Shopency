import { FaCartPlus } from "react-icons/fa";
import styled from "styled-components";
import { useCart } from "./CartContext";
import { useToast } from "./Toast";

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

export function CartButton({ children = "Add to cart", item, ...props }) {
  const { setCartItemsCount, setCartItems } = useCart();
  const showToast = useToast();

  function handleAddToCart() {
    const price = Number(String(item.price).replace(/[^0-9.]/g, ""));
    showToast("An Item was Added to cart Successfully");
    setCartItemsCount((prev) => prev + 1);
    setCartItems((prev) => {
      const exists = prev.some((i) => i.id === item.name);

      if (exists) {
        return prev.map((i) => (i.id === item.name ? { ...i, quantity: i.quantity + 1 } : i));
      }

      return [...prev, { ...item, id: item.name, price, quantity: 1 }];
    });
  }
  return (
    <CartButtonBase onClick={handleAddToCart} {...props}>
      <FaCartPlus style={{ color: "#fb85db" }} />
      {children}
    </CartButtonBase>
  );
}
