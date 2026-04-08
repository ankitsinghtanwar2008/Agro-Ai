import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function Earth() {
  const ref = useRef();

  useFrame(() => {
    ref.current.rotation.y += 0.002;
  });

  return (
    <mesh ref={ref} position={[-3, 0, 0]}>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshStandardMaterial color="#2563eb" />
    </mesh>
  );
}