import { useGLTF } from "@react-three/drei";

export default function Plant() {
  try {
    const { scene } = useGLTF("/models/plant.glb");
    return <primitive object={scene} scale={1.5} />;
  } catch (e) {
    console.log("Model load error", e);
    return null;
  }
}