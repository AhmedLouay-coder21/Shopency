import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { useRef } from "react";
import { useLoader, useFrame } from "@react-three/fiber";

function PS5() {
  const gltf = useLoader(GLTFLoader, "/3d_models/PS5/scene.gltf");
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

  return <primitive ref={ref} object={gltf.scene} scale={3.2} />;
}

export default PS5;
