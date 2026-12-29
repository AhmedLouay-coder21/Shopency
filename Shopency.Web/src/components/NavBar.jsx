import { Button } from "./Button";
import styled from "styled-components";
import { Logo } from "./Logo";
import { navLinks } from "../routes";
import { Link, NavLink } from "react-router";
import Cart from "../features/cart/Cart";
import ChatBox from "../features/chat/ChatBox";

function NavBar() {
  return (
    <NavBarHeader>
      <NavLogo as={Link} to="/" aria-label="Shopency home">
        Shopency
      </NavLogo>
      <NavLinks aria-label="Main">
        {navLinks.map((link) => (
          <NavButton as={NavLink} to={link.path} key={link.id}>
            {link.id}
          </NavButton>
        ))}
      </NavLinks>
      <Actions>
        <ChatBox />
        <Cart />
      </Actions>
    </NavBarHeader>
  );
}

const NavBarHeader = styled.header`
  display: grid;
  grid-template-columns: 1fr auto auto;
  grid-template-areas: "logo links actions";
  align-items: center;
  column-gap: 30px;
  padding: 0 clamp(0.75rem, 2vw, 1rem);
  box-sizing: border-box;
  width: 100%;
  height: var(--navbar-height);
  position: relative;
  z-index: 10;

  @media (max-width: 600px) {
    column-gap: 6px;
    padding: 0 8px;
  }
`;

const NavLogo = styled(Logo)`
  grid-area: logo;
  justify-self: start;
  text-decoration: none;
  cursor: pointer;

  @media (max-width: 600px) {
    font-size: clamp(1rem, 5.2vw, 1.75rem);
  }
`;

const NavLinks = styled.nav`
  grid-area: links;
  display: flex;
  align-items: center;
  gap: clamp(8px, 3vw, 50px);

  @media (max-width: 600px) {
    gap: 2px;
  }
`;

const NavButton = styled(Button)`
  && {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: auto;
    height: 40px;
    padding: 0 12px;
    font-size: 1rem;
    white-space: nowrap;
    text-decoration: none;

    @media (max-width: 600px) {
      height: 32px;
      padding: 0 clamp(4px, 1.5vw, 12px);
      font-size: clamp(0.75rem, 3.5vw, 0.95rem);
    }
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background-color: #f739c5;
    transition: width 0.3s ease;
  }
  &.active::after {
    width: 100%;
  }
  &:focus-visible {
    outline: 2px solid #f739c5;
  }
`;

const Actions = styled.div`
  grid-area: actions;
  display: flex;
  align-items: center;
  gap: 30px;

  @media (max-width: 600px) {
    gap: 2px;
  }
`;

export default NavBar;
