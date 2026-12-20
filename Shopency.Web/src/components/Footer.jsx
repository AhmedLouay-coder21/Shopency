import styled from "styled-components";
import { Logo } from "./Models/Logo";

const FooterBase = styled.footer`
  margin-top: auto;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem clamp(1rem, 4vw, 4rem);
  color: #b9b3cc;
  font-size: 0.85rem;
  background: #0f0b1d;
  border-top: 1px solid rgba(247, 57, 197, 0.18);
`;

const Copyright = styled.p`
  margin: 0;
`;

function Footer() {
  return (
    <FooterBase>
      <Logo>Shopency</Logo>
      <Copyright>&copy; {new Date().getFullYear()} Shopency. All rights reserved.</Copyright>
    </FooterBase>
  );
}

export default Footer;
