import { Suspense, useContext, useLayoutEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Decal, Float, useTexture } from "@react-three/drei";
import { SceneVisibility } from "./sceneVisibility";

type Technology = { name: string; icon: string };

function Spheres({ technologies, onReady }: { technologies: Technology[]; onReady: () => void }) {
  const logos = useTexture(technologies.map(({ icon }) => icon));
  const { width, height } = useThree((state) => state.size);
  const columns = Math.min(7, Math.max(2, Math.floor(width / 105)));
  const cellWidth = width / columns;

  useLayoutEffect(onReady, [onReady]);

  return (
    <>
      <hemisphereLight intensity={2.4} groundColor="#725bb6" />
      <directionalLight position={[-3, 6, 10]} intensity={1.6} />
      {logos.map((logo, index) => (
        <group key={technologies[index].name} position={[
          ((index % columns) + 0.5) * cellWidth - width / 2,
          height / 2 - Math.floor(index / columns) * 112 - 37,
          0,
        ]}>
          <Float speed={2} rotationIntensity={0.45} floatIntensity={4} floatingRange={[-1, 1]}>
            <mesh scale={31} onPointerOver={(event) => { event.object.scale.setScalar(35); }} onPointerOut={(event) => { event.object.scale.setScalar(31); }}>
              <icosahedronGeometry args={[1, 2]} />
              <meshStandardMaterial color="#efeaff" flatShading polygonOffset polygonOffsetFactor={1} />
              <Decal position={[0, 0, 1]} rotation={[0, 0, 0]} scale={[1.25, 1.25, 1]}>
                <meshBasicMaterial map={logo} transparent depthWrite={false} polygonOffset polygonOffsetFactor={-4} />
              </Decal>
            </mesh>
          </Float>
        </group>
      ))}
    </>
  );
}

export default function BallCanvas({ technologies }: { technologies: Technology[] }) {
  const visible = useContext(SceneVisibility);
  const [ready, setReady] = useState(false);
  const markReady = useState(() => () => setReady(true))[0];

  return (
    <div className={ready ? "tech-canvas is-ready" : "tech-canvas"}>
      <Canvas orthographic camera={{ position: [0, 0, 200], zoom: 1 }} frameloop={visible ? "always" : "never"} dpr={1}>
        <Suspense fallback={null}>
          <Spheres technologies={technologies} onReady={markReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}
