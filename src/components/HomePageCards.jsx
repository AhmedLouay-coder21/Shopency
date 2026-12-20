import ProductCard from "./ProductCard";
import AirPods from "./Models/AirPods";
import PS5 from "./Models/PS5";
import XboxController from "./Models/XboxController";
import { ProductImages } from "./Images";

const cards = [
  {
    id: "airpods",
    name: "Airpods",
    description:
      "Wireless earbuds with a compact charging case. Quick pairing, clear sound, and all-day battery with case top-ups.",
    price: "$249",
    model: AirPods,
    background: ProductImages[0].url,
  },
  {
    id: "ps5",
    name: "Playstation 5",
    description:
      "Sony Interactive Entertainment's ninth-generation home video game console, first launched in November 2020, built around fast SSD loading, 4K gaming, ray tracing, and the tactile DualSense wireless controller.",
    price: "$649.00",
    model: PS5,
    background: ProductImages[4].url,
  },
  {
    id: "xbox",
    name: "Xbox Controller",
    description:
      "Microsoft's main gamepad for Xbox Series X|S and Xbox One, built with an asymmetric thumbstick layout, sculpted ergonomic grips, and multi-device wireless support",
    price: "$64.99",
    model: XboxController,
    background: ProductImages[1].url,
  },
];

export function HomePageCards() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "1rem",
        width: "100%",
      }}
    >
      {cards.map(({ id, ...product }) => (
        <ProductCard key={id} style={{ margin: "10px" }} {...product} />
      ))}
    </div>
  );
}
