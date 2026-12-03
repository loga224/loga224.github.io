import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import CanvasLoader from "../layout/Loader";

function Computer() {
  const computer = useGLTF("/desktop_pc/scene.gltf");
  return (
    <>
      <hemisphereLight intensity={0.6} groundColor="black" />
      <directionalLight position={[2, 7, 5]} intensity={2} />
      <primitive object={computer.scene} position={[0, -1.3, 0]} rotation={[0, -0.2, 0]} />
    </>
  );
}

export default function ComputersCanvas() {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [17, 5, 12], fov: 39 }}>
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={1.25} maxPolarAngle={1.55} />
        <Computer />
      </Suspense>
    </Canvas>
  );
}
