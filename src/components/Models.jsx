import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import AirPods from "./Models/AirPods";
import PS5 from "./Models/PS5";
import XboxController from "./Models/XboxController";
import { useState } from "react";

function Models() {
  const list = [AirPods, PS5, XboxController];
  const [RandomDevice] = useState(() => {
    const randomIndex = Math.floor(Math.random() * list.length);
    return list[randomIndex];
  });
  return (
    <div style={{ width: "75vw", height: "75vh", margin: "0 auto" }}>
      <Canvas>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <directionalLight position={[-5, 2, -5]} intensity={1} />
        <Suspense fallback={null}>
          <RandomDevice />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}

export default Models;
