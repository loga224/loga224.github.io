import { Suspense, useContext, useLayoutEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { SceneReady, SceneVisibility } from "./sceneVisibility";

function Earth() {
  const earth = useGLTF("/planet/scene.gltf");
  const markReady = useContext(SceneReady);
  useLayoutEffect(markReady, [markReady]);
  return <primitive object={earth.scene} scale={2.5} />;
}

export default function EarthCanvas() {
  const visible = useContext(SceneVisibility);

  return (
    <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.4]} camera={{ fov: 43, position: [-4, 2, 7] }}>
      <Suspense fallback={null}>
        <ambientLight intensity={1.6} />
        <directionalLight position={[-3, 4, 5]} intensity={2.4} />
        <OrbitControls autoRotate={visible} autoRotateSpeed={0.7} enablePan={false} enableZoom={false} minPolarAngle={1.05} maxPolarAngle={1.85} />
        <Earth />
      </Suspense>
    </Canvas>
  );
}
