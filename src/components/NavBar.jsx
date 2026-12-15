import { Button } from "./Button";
import styled from "styled-components";

function NavBar() {
  return (
    <NavBarHeader>
      <Button>Home</Button>
      <Button>Products</Button>
      <Button>Cart</Button>
    </NavBarHeader>
  );
}
const NavBarHeader = styled.div`
  display: flex;
  gap: 10%;
  padding: 4em;
  justify-content: center;
  margin-bottom: 0;
  background: black;
`;

export default NavBar;
