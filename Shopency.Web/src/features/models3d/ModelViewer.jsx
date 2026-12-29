import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, Environment, OrbitControls } from "@react-three/drei";

function Models({ model: Model }) {
  return (
    <Canvas camera={{ fov: 45 }} dpr={[1, 2]} resize={{ offsetSize: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <directionalLight position={[-5, 2, -5]} intensity={1} />
      <Suspense fallback={null}>
        <Bounds fit margin={1.3}>
          <Center>
            <Model />
          </Center>
        </Bounds>
        <Environment files="/hdri/city.hdr" />
      </Suspense>
      <OrbitControls makeDefault enableZoom={false} enablePan={false} />
    </Canvas>
  );
}

export default Models;
