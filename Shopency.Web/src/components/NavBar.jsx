import { Button } from "./Button";
import styled from "styled-components";
import { Logo } from "./Logo";
import { useState } from "react";
import { navLinks } from "./routes";
import { NavLink } from "react-router";

function NavBar() {
  const [active, setActive] = useState("Home");
  return (
    <NavBarHeader>
      <Logo>Shopency</Logo>
      <NavLinks>
        {navLinks.map((link) => (
          <NavButton
            as={NavLink}
            to={link.path}
            key={link.id}
            $active={active === link.id}
            onClick={() => setActive(link.id)}
          >
            {link.id}
          </NavButton>
        ))}
      </NavLinks>
    </NavBarHeader>
  );
}

const NavBarHeader = styled.header`
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
  gap: clamp(8px, 3vw, 10%);
  padding: clamp(0.5em, 2vw, 1em);
  margin-bottom: 0;
  box-sizing: border-box;
  width: 100%;
  position: relative;
  z-index: 10;
  height: var(--navbar-height);
  box-sizing: border-box;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: clamp(4px, 3vw, 50px);
  min-width: 0;
`;

const NavButton = styled(Button)`
  && {
    position: relative;
    width: auto;
    min-width: 0;
    flex: 0 1 auto;
    margin: 0;
    padding: clamp(2px, 1vw, 8px) clamp(2px, 1.2vw, 16px);
    font-size: clamp(0.65rem, 3vw, 1rem);
    white-space: nowrap;
    transition: color 0.3s ease;
    text-decoration: none;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -5px;
    left: 0;
    width: ${(p) => (p.$active ? "100%" : "0")};
    height: 2px;
    background-color: #f739c5;
    transition: width 0.3s ease;
  }
`;

export default NavBar;
