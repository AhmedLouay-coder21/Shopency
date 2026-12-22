import styled from "styled-components";
import Hero from "./Hero";
import { HomePageCards } from "./HomePageCards";
import Footer from "./Footer";

const HeroSection = styled.div`
  background-image:
    linear-gradient(
      to right,
      rgba(0, 0, 0, 0.85) 0%,
      rgba(0, 0, 0, 0.6) 40%,
      rgba(0, 0, 0, 0) 100%
    ),
    url("/HomePage.png");

  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;

  width: 100%;
  min-height: 75vh;

  margin-top: calc(0px - var(--navbar-height));
  padding-top: var(--navbar-height);
  box-sizing: border-box;

  @media (max-width: 768px) {
    background-image:
      linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.45)), url("/HomePage.png");

    background-size: cover;
  }
`;

function HomePage() {
  return (
    <div>
      <HeroSection>
        <Hero />
      </HeroSection>

      <div style={{ background: "rgb(15, 11, 29)" }}>
        <h1 style={{ color: "white", marginLeft: "50px" }}>Top products</h1>
        <HomePageCards />
      </div>

      <Footer />
    </div>
  );
}

export default HomePage;
