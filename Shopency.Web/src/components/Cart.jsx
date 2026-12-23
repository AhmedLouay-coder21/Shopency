import { BsCart2 } from "react-icons/bs";
import styled from "styled-components";
import { useCart } from "./CartContext";

function Cart() {
  const { cartItemsCount } = useCart();
  return (
    <CartButton>
      <BsCart2 />
      <CartNumber>{cartItemsCount}</CartNumber>
    </CartButton>
  );
}
const CartButton = styled.button`
  display: inline-flex;
  align-items: start;
  justify-content: center;
  margin-bottom: 10px;
  padding: 0.75rem 1.5rem;
  color: #f739c5;
  border: none;
  background-color: transparent;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
  font-size: 2rem;

  .cart-btn:hover {
    background-color: #374151;
  }
`;
const CartNumber = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  background-color: black;
  color: #f739c5;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  box-sizing: border-box;
  border-radius: 50px;
  white-space: nowrap;
  flex-shrink: 0;
`;

export default Cart;
