import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

interface HandballProps {
  position: [number, number, number];
  radius?: number;
}

// Procedural handball: a sphere with a generated panel texture and a bump map for the seams
export const Handball = ({ position, radius = 1.8 }: HandballProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [map, bumpMap] = useTexture(["/3d_models/handball-color.jpg", "/3d_models/handball-bump.jpg"]);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  useFrame((state) => {
    if (groupRef.current) {
      // same float as the dumbbell (Canvas3D) so the dumbbell keeps leaning on the ball
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh rotation={[0.35, 0.6, 0]}>
        <sphereGeometry args={[radius, 96, 64]} />
        <meshStandardMaterial map={map} bumpMap={bumpMap} bumpScale={0.6} roughness={0.55} metalness={0.05} />
      </mesh>
    </group>
  );
};
