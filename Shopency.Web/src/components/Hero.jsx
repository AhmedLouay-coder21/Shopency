import styled from "styled-components";
import { Link } from "react-router";

function Hero() {
  return (
    <HeroSection>
      <Copy>
        <Title>The GTA&nbsp;VI DualSense</Title>
        <Text>
          Limited edition, in black or white. Not sure what to pick? Ask the shopping assistant in
          the top bar.
        </Text>
        <Actions>
          <ShopLink to="/products">Shop all products</ShopLink>
          <AskButton type="button" onClick={() => window.dispatchEvent(new Event("open-chat"))}>
            Ask the assistant
          </AskButton>
        </Actions>
      </Copy>

      <Controllers>
        <img
          src="/Products_Images/DualSense_GTAVI_Edition_Black.png"
          alt="Black GTA VI limited edition DualSense controller"
        />
        <img
          src="/Products_Images/DualSense_GTAVI_Edition_White.png"
          alt="White GTA VI limited edition DualSense controller"
        />
      </Controllers>
    </HeroSection>
  );
}

const HeroSection = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: max(640px, 92vh);
  margin-top: calc(0px - var(--navbar-height));
  padding: calc(var(--navbar-height) + clamp(24px, 6vh, 72px)) clamp(20px, 6vw, 120px) 0;
  box-sizing: border-box;
  overflow: hidden;
  color: white;
  background:
    linear-gradient(to bottom, rgba(28, 18, 76, 0.75), rgba(28, 18, 76, 0.3) 45%, transparent 65%),
    url("/HomePage.png") center 85% / cover no-repeat;
`;

const Copy = styled.div`
  max-width: 34rem;
`;

const Title = styled.h1`
  margin: 0;
  font-size: clamp(2.75rem, 6vw, 5.5rem);
  line-height: 0.98;
  letter-spacing: -0.02em;
  text-wrap: balance;
`;

const Text = styled.p`
  max-width: 28rem;
  margin: 1.25rem 0 1.75rem;
  font-size: clamp(1rem, 1.4vw, 1.25rem);
  line-height: 1.5;
  text-shadow: 0 1px 12px rgba(28, 18, 76, 0.6);
`;

const ShopLink = styled(Link)`
  display: inline-block;
  padding: 0.85rem 1.6rem;
  border-radius: 4px;
  background: white;
  color: #23123d;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    background: #ffd9f3;
  }

  &:focus-visible {
    outline: 3px solid #f739c5;
    outline-offset: 3px;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const AskButton = styled.button`
  padding: 0.85rem 1.6rem;
  border: 1px solid #f739c5;
  border-radius: 4px;
  background: rgba(35, 18, 61, 0.8);
  color: white;
  font: inherit;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #23123d;
  }

  &:focus-visible {
    outline: 3px solid #f739c5;
    outline-offset: 3px;
  }
`;

const Controllers = styled.div`
  position: absolute;
  right: 4vw;
  bottom: -2vh;
  display: flex;
  align-items: flex-end;
  width: min(720px, 48vw, 90vh);

  img {
    width: 56%;
    height: auto;
    filter: drop-shadow(0 18px 14px rgba(80, 30, 60, 0.4));
  }

  img:first-child {
    transform: rotate(-9deg) translateY(-8%);
  }

  img:last-child {
    margin-left: -12%;
    transform: rotate(7deg);
  }

  @media (max-width: 768px) {
    position: static;
    width: 100%;
    margin-top: auto;
    padding: 32px 0 24px;
  }
`;

export default Hero;
