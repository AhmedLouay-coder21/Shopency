import { GeneralButton } from "./Button";
import { FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <div style={{ padding: "0 1rem", color: "white", marginLeft: "10%" }}>
      <h1 style={{ fontSize: "clamp(40px, 9vw, 100px)", marginTop: "10%" }}>Shop with Ease!</h1>
      <p style={{ fontSize: "clamp(16px, 2.5vw, 25px)" }}>
        An e commerce thats supported by an ai agent to help you with every step
      </p>
      <GeneralButton>
        Browse Products <FaArrowRight />
      </GeneralButton>
    </div>
  );
}
export default Hero;
