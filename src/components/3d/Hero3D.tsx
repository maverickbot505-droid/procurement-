"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Stars, ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

interface Hero3DProps {
  className?: string;
}

function IndustrialComposition() {
  const groupRef = React.useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced) {
        groupRef.current.rotation.y += delta * 0.02;
        groupRef.current.rotation.z += delta * 0.01;
      }
    }
  });

  const material = new THREE.MeshStandardMaterial({
    color: 0x0b1120,
    roughness: 0.45,
    metalness: 0.35,
  });
  const accentMaterial = new THREE.MeshStandardMaterial({
    color: 0xc5a059,
    roughness: 0.3,
    metalness: 0.5,
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.3, 0]}>
        <boxGeometry args={[6, 0.6, 4]} />
        <meshStandardMaterial color={0x070a14} roughness={0.5} metalness={0.2} />
      </mesh>

      <group position={[-1.6, 1, 0]}>
        <Box args={[1.2, 1.4, 0.9]} material={material} position={[0, 0.7, 0]} castShadow receiveShadow />
        <Box args={[1.2, 1.4, 0.9]} material={material} position={[0, 2.1, 0]} castShadow receiveShadow />
        <Box args={[1.2, 0.8, 0.9]} material={accentMaterial} position={[0, 2.8, 0]} castShadow receiveShadow />
      </group>

      <group position={[0.4, 0.6, -0.5]}>
        <Box args={[1, 1.2, 1]} material={material} position={[0, 0.6, 0]} castShadow receiveShadow />
        <Box args={[1, 1.2, 1]} material={material} position={[0, 1.8, 0]} castShadow receiveShadow />
      </group>

      <group position={[2, 1.4, 0.6]}>
        <Box args={[0.9, 1.1, 0.8]} material={material} position={[0, 0.55, 0]} castShadow receiveShadow />
        <Box args={[0.9, 1.1, 0.8]} material={accentMaterial} position={[0, 1.65, 0]} castShadow receiveShadow />
      </group>

      <group position={[-3, 3, -1]}>
        <mesh castShadow position={[2.5, 0, 0]}>
          <boxGeometry args={[5, 0.18, 0.18]} />
          <meshStandardMaterial color={0x0b1120} roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh castShadow position={[5, -1.3, 0]}>
          <boxGeometry args={[0.18, 2.6, 0.18]} />
          <meshStandardMaterial color={0x0b1120} roughness={0.4} metalness={0.3} />
        </mesh>
      </group>

      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow />
      <pointLight color={0xc5a059} position={[-4, 3, 2]} intensity={0.8} />
      <ContactShadows opacity={0.5} scale={10} blur={2} far={5} />
      <Environment preset="city" />
    </group>
  );
}

export default function Hero3D({ className }: Hero3DProps) {
  return (
    <div className={className}>
      <Canvas
        shadows
        camera={{ position: [0, 4, 8], fov: 45 }}
        gl={{ powerPreference: "high-performance", antialias: true, alpha: true }}
      >
        <Stars radius={100} depth={50} count={300} factor={4} saturation={0} fade speed={1} />
        <IndustrialComposition />
      </Canvas>
    </div>
  );
}
