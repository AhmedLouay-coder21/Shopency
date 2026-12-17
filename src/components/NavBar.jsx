import { Button } from "./Button";
import styled from "styled-components";
import { Logo } from "./Models/Logo";
import { useState } from "react";

function NavBar() {
  const [active, setActive] = useState("Home");
  return (
    <NavBarHeader>
      <Logo>Shopency</Logo>
      <div style={{ display: "flex", gap: "50px" }}>
        {["Home", "Products", "Cart"].map((label) => (
          <NavButton key={label} $active={active === label} onClick={() => setActive(label)}>
            {label}
          </NavButton>
        ))}
      </div>
    </NavBarHeader>
  );
}
const NavBarHeader = styled.div`
  display: flex;
  gap: 10%;
  padding: 1em;
  justify-content: space-around;
  align-items: center;
  margin-bottom: 0;
`;

const NavButton = styled(Button)`
  position: relative;
  transition: color 0.3s ease;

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
