import Hero from "../features/home/Hero";
import { HomePageCards } from "../features/home/HomePageCards";

function HomePage() {
  return (
    <div>
      <Hero />

      <div
        style={{
          display: "flow-root",
          background: "rgb(15, 11, 29)",
          backgroundImage: 'url("/HomePage.png")',
        }}
      >
        <h1 style={{ color: "white", marginLeft: "50px" }}>Top products</h1>
        <HomePageCards />
      </div>
    </div>
  );
}

export default HomePage;
