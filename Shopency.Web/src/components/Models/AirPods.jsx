import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { useRef } from "react";
import { useLoader, useFrame } from "@react-three/fiber";

function AirPods() {
  const gltf = useLoader(GLTFLoader, "/3d_models/AirPods/scene.gltf");
  const ref = useRef();

  useFrame((state, delta) => {
    ref.current.rotation.y += delta;
  });

  gltf.scene.traverse((o) => {
    if (o.isMesh) {
      const m = o.material;
      if (m.transparent) {
        m.transparent = false;
        m.alphaTest = 0.5;
        m.depthWrite = true;
        m.needsUpdate = true;
      }
      m.side = 2;
    }
  });

  return <primitive ref={ref} object={gltf.scene} scale={0.5} />;
}

export default AirPods;
