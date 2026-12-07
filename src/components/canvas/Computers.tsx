import { Suspense, useContext, useLayoutEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { SceneReady, SceneVisibility } from "./sceneVisibility";

function Workstation() {
  const computer = useGLTF("/desktop_pc/scene.gltf");
  const markReady = useContext(SceneReady);
  useLayoutEffect(markReady, [markReady]);
  const { width, height } = useThree((state) => state.size);
  const scale = Math.min(1, width / height / 1.6);

  return (
    <>
      <hemisphereLight intensity={1.1} groundColor="#28203d" />
      <directionalLight position={[2, 7, 5]} intensity={2.8} />
      <directionalLight position={[-5, 3, -4]} color="#9571ff" intensity={2} />
      <primitive object={computer.scene} scale={scale} position={[0.45 * scale, -1.15 * scale, -0.65 * scale]} rotation={[0, -0.2, 0]} />
    </>
  );
}

export default function ComputersCanvas() {
  const visible = useContext(SceneVisibility);
  return (
    <Canvas frameloop={visible ? "demand" : "never"} dpr={[1, 1.4]} camera={{ position: [17, 5, 12], fov: 29 }}>
      <Suspense fallback={null}>
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={1.18} maxPolarAngle={1.53} />
        <Workstation />
      </Suspense>
    </Canvas>
  );
}
