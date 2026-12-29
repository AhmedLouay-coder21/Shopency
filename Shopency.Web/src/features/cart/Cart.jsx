import { BsCart2 } from "react-icons/bs";
import styled from "styled-components";
import { useCart } from "../../components/CartContext";
import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useToast } from "../../components/Toast";

function Cart() {
  const { cartItems = [], setCartItems } = useCart();
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const closeCart = () => setIsCartOpen(false);
  const showToast = useToast();
  const total = cartItems.reduce((sum, item) => sum + Number(item.price) * (item.quantity ?? 1), 0);
  function removeFromCart(id) {
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;

    setCartItems((prev) => prev.filter((i) => i.id !== id));
  }
  function handleCheckOut() {
    setCartItems([]);
    showToast("Items checked out successfully!");
  }

  return (
    <div>
      <CartButton onClick={() => setIsCartOpen(true)} aria-label="Open cart">
        <BsCart2 />
        <CartNumber>{count}</CartNumber>
      </CartButton>

      <Backdrop $active={isCartOpen} onClick={closeCart} />

      <OpenCart $active={isCartOpen}>
        <Header>
          <Title>Cart</Title>
          <CloseCartButton onClick={closeCart} aria-label="Close cart">
            <FaTimes />
          </CloseCartButton>
        </Header>

        {cartItems.length === 0 ? (
          <Empty>Your cart is empty.</Empty>
        ) : (
          <>
            <ItemList>
              {cartItems.map((item) => (
                <Item key={item.id}>
                  <Thumb src={item.image} alt="" />
                  <Info>
                    <Name>{item.name}</Name>
                    <Price>
                      ${Number(item.price).toFixed(2)} × {item.quantity ?? 1}
                    </Price>
                  </Info>
                  <RemoveButton onClick={() => removeFromCart(item.id)}>Remove</RemoveButton>
                </Item>
              ))}
            </ItemList>

            <Footer>
              <TotalRow>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </TotalRow>
              <CheckoutButton onClick={handleCheckOut}>Checkout</CheckoutButton>
            </Footer>
          </>
        )}
      </OpenCart>
    </div>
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
  background: transparent;
  font-size: 2rem;
  font-weight: 600;
  cursor: pointer;

  @media (max-width: 600px) {
    margin: 0;
    padding: 4px 0 4px 4px;
    font-size: 1.4rem;
  }

  &:hover {
    filter: drop-shadow(0 0 8px #f739c5);
  }
`;

const CartNumber = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  box-sizing: border-box;
  border-radius: 50px;
  background: black;
  color: #f739c5;
  font-size: 1rem;

  @media (max-width: 600px) {
    min-width: 15px;
    height: 15px;
    padding: 0 3px;
    font-size: 0.7rem;
  }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(10, 8, 25, 0.6);
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  pointer-events: ${({ $active }) => ($active ? "auto" : "none")};
  transition: opacity 0.3s ease;
`;

const OpenCart = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  width: min(400px, 90vw);
  height: 100dvh;
  box-sizing: border-box;
  padding: 1.5rem;
  overflow-y: auto;

  background: linear-gradient(180deg, #171529 0%, #2b2142 60%, #6b3b5c 100%);

  transform: translateX(${({ $active }) => ($active ? "0" : "100%")});
  visibility: ${({ $active }) => ($active ? "visible" : "hidden")};
  transition:
    transform 0.3s ease,
    visibility 0s ${({ $active }) => ($active ? "0s" : "0.3s")};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 2rem;
  color: #e14cc4;
  text-shadow: 0 0 12px rgba(247, 57, 197, 0.7);
`;

const CloseCartButton = styled.button`
  display: flex;
  background: transparent;
  border: none;
  color: #e88bd6;
  font-size: 1.3rem;
  cursor: pointer;

  &:hover {
    color: white;
  }
`;

const Empty = styled.p`
  color: #e88bd6;
`;

const ItemList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 0 0 2rem;
  padding: 0;
  list-style: none;
`;

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  border-radius: 16px;
  background: #1f2a4b;
  color: #e88bd6;
`;

const Thumb = styled.img`
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  object-fit: contain;
  border-radius: 10px;
  background: linear-gradient(180deg, #8b6fb5, #e8a08f 60%, #1f2a4b);
`;

const Info = styled.div`
  flex: 1;
  min-width: 0;
`;

const Name = styled.h3`
  margin: 0 0 0.4rem;
  font-size: 1rem;
`;

const Price = styled.p`
  margin: 0;
  font-size: 0.9rem;
  font-weight: 700;
`;

const OutlinedButton = styled.button`
  font-family: inherit;
  color: #e88bd6;
  background: #1b1f38;
  border: 1px solid #e88bd6;
  border-radius: 8px;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    background: #e88bd6;
    color: #1b1f38;
  }
`;

const RemoveButton = styled(OutlinedButton)`
  padding: 0.35rem 0.6rem;
  font-size: 0.8rem;
`;

const Footer = styled.div`
  margin-top: auto;
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  color: white;
  font-size: 1.2rem;
  font-weight: 700;
`;

const CheckoutButton = styled(OutlinedButton)`
  width: 100%;
  padding: 0.9rem;
  font-size: 1rem;
`;

export default Cart;
