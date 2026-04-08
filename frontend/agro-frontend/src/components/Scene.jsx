import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useRef } from "react";
import Plant from "./Plant";
import Earth from "./Earth";

// 🔹 Floating Box
function FloatingBox() {
  const ref = useRef();

  useFrame(() => {
    ref.current.rotation.x += 0.005;
    ref.current.rotation.y += 0.005;
  });

  return (
    <mesh ref={ref} position={[2, 0, 0]}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color="#22c55e" />
    </mesh>
  );
}

// 🔹 Floating Sphere
function FloatingSphere() {
  const ref = useRef();

  useFrame(({ clock }) => {
    ref.current.position.y = Math.sin(clock.elapsedTime) * 1;
  });

  return (
    <mesh ref={ref} position={[-2, 0, 0]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#4ade80" />
    </mesh>
  );
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }} className="w-full h-full">

      {/* ✨ LIGHT STARS (optimized) */}
      <Stars radius={30} depth={20} count={800} factor={2} fade />

      {/* 💡 LIGHTING (REALISTIC) */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} intensity={1.5} />
      <pointLight position={[-3, -3, -3]} intensity={1} color="#22c55e" />

      {/* 🌿 MODELS */}
      <group position={[0, -1, 0]}>
        <Plant />
      </group>

      <Earth />

      {/* 🔄 OBJECTS */}
      <FloatingBox />
      <FloatingSphere />

      {/* 🎮 CONTROLS */}
      <OrbitControls enableZoom={false} enablePan={false} />

    </Canvas>
  );
}