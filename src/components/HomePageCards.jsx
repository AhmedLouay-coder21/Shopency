import styled from "styled-components";
import Models from "./Models";
import AirPods from "./Models/AirPods";
import PS5 from "./Models/PS5";
import XboxController from "./Models/XboxController";

const HomePageCard = styled.div`
  font-family: "Rubik Glitch", system-ui;
  font-size: 2rem;
  font-weight: 400;
  min-width: 100px;
  height: 100%;
  line-height: 35px;
  text-align: center;
  white-space: nowrap;
  border: 10px solid red;
  text-shadow:
    0 0 6px #f739c5,
    0 0 14px #f739c5,
    0 0 28px #8a2be2;
`;

const cards = [
  { id: "airpods", model: AirPods },
  { id: "ps5", model: PS5 },
  { id: "xbox", model: XboxController },
];

export function HomePageCards() {
  return (
    <div style={{ display: "flex", justifyContent: "center", minWidth: "100%", minHeight: "100%" }}>
      {cards.map(({ id, model }) => (
        <HomePageCard key={id}>
          <Models model={model} />
        </HomePageCard>
      ))}
    </div>
  );
}
