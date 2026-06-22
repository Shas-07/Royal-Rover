"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Torus } from "@react-three/drei";
import * as THREE from "three";

function CrownScene() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh scale={hovered ? 1.08 : 1}>
          <octahedronGeometry args={[1.2, 0]} />
          <MeshDistortMaterial
            color="#6E00FF"
            emissive="#B026FF"
            emissiveIntensity={hovered ? 0.6 : 0.3}
            metalness={0.9}
            roughness={0.1}
            distort={0.2}
            speed={2}
          />
        </mesh>
      </Float>

      <Torus args={[2, 0.02, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#6E00FF" transparent opacity={0.4} />
      </Torus>
      <Torus args={[2.3, 0.015, 16, 100]} rotation={[Math.PI / 2, 0, 0.5]}>
        <meshBasicMaterial color="#FFD700" transparent opacity={0.3} />
      </Torus>

      <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.8, 2, 64]} />
        <meshBasicMaterial color="#FFD700" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function Crown3D() {
  return (
    <div className="h-[400px] w-full md:h-[500px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#FFD700" />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color="#6E00FF" />
        <CrownScene />
      </Canvas>
    </div>
  );
}
