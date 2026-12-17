import { useRef } from "react";
import { useLoader, useFrame } from "@react-three/fiber";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { SRGBColorSpace } from "three";
import { useTexture, Center } from "@react-three/drei";

function XboxController() {
  const gltf = useLoader(GLTFLoader, "/3d_models/XboxController/scene.gltf");
  const diffuse = useTexture("/3d_models/XboxController/textures/material_diffuse.png");
  const ref = useRef();

  diffuse.flipY = false;
  diffuse.colorSpace = SRGBColorSpace;

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta;
  });

  gltf.scene.traverse((o) => {
    if (o.isMesh) {
      o.material.map = diffuse;
      o.material.side = 2;
      o.material.metalness = 0.3;
      o.material.roughness = 0.5;
      o.material.needsUpdate = true;
    }
  });

  return (
    <group ref={ref}>
      <Center>
        <primitive object={gltf.scene} scale={6} />
      </Center>
    </group>
  );
}

export default XboxController;
