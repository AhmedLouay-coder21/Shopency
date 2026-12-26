import styled from "styled-components";
import { FaGithub } from "react-icons/fa";
import { Logo } from "./Logo";

const FooterBase = styled.footer`
  margin-top: auto;
  width: 100%;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem clamp(1rem, 4vw, 4rem);
  color: #b9b3cc;
  font-size: 0.85rem;
  background: #0f0b1d;
  border-top: 1px solid rgba(247, 57, 197, 0.18);
`;

const FooterLogo = styled(Logo)`
  justify-self: start;
  font-size: clamp(1rem, 4.5vw, 2rem);
`;

const GitHubLink = styled.a`
  display: flex;
  color: #f739c5;
  font-size: 2.5rem;
  filter: drop-shadow(0 0 4px #f739c5);
  transition: filter 0.2s;

  &:hover {
    filter: drop-shadow(0 0 10px #f739c5);
  }
`;

const Copyright = styled.p`
  margin: 0;
  min-width: 0;
  text-align: right;

  @media (max-width: 600px) {
    font-size: 0.7rem;
  }
`;

function Footer() {
  return (
    <FooterBase>
      <FooterLogo>Shopency</FooterLogo>
      <GitHubLink
        href="https://github.com/AhmedLouay-coder21/Shopency"
        target="_blank"
        rel="noreferrer"
        aria-label="View on GitHub"
      >
        <FaGithub />
      </GitHubLink>
      <Copyright>
        Portfolio demo, no real orders.
        <br />
        &copy; {new Date().getFullYear()} Shopency. All rights reserved.
      </Copyright>
    </FooterBase>
  );
}

export default Footer;
