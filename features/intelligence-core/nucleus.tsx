"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { core } from "./config";

/**
 * A compact AI compute module: stacked circuit-board layers, a glassy
 * processor surface, and a bright central intelligence indicator.
 * Deliberately avoids atom, planet, and physics-laboratory imagery.
 */
export function Nucleus({ motionEnabled = true }: { motionEnabled?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const indicator = useRef<THREE.Mesh>(null);

  const boardEdges = useMemo(() => {
    const geometry = new THREE.BoxGeometry(1.62, 0.12, 1.24);
    const edges = new THREE.EdgesGeometry(geometry);
    geometry.dispose();
    return edges;
  }, []);

  useFrame((state, delta) => {
    if (!motionEnabled || !group.current) return;
    const d = Math.min(delta, 0.05);
    group.current.rotation.y += core.motion.coreRotation * d;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.025;
    if (indicator.current) {
      const pulse = 0.9 + (Math.sin(state.clock.elapsedTime * 1.7) + 1) * 0.09;
      indicator.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={group}>
      {/* Lower motherboard plate */}
      <mesh position={[0, -0.23, 0]}>
        <boxGeometry args={[1.72, 0.12, 1.34]} />
        <meshStandardMaterial color="#0b1728" metalness={0.88} roughness={0.3} />
      </mesh>
      <lineSegments geometry={boardEdges} position={[0, -0.23, 0]}>
        <lineBasicMaterial color="#c7a45c" transparent opacity={0.76} />
      </lineSegments>

      {/* Raised compute module */}
      <mesh position={[0, 0.015, 0]}>
        <boxGeometry args={[1.12, 0.34, 0.9]} />
        <meshPhysicalMaterial
          color="#102744"
          metalness={0.72}
          roughness={0.22}
          clearcoat={0.9}
          clearcoatRoughness={0.18}
          emissive="#123d70"
          emissiveIntensity={0.32}
        />
      </mesh>

      {/* Inner processor surface */}
      <mesh position={[0, 0.205, 0]}>
        <boxGeometry args={[0.68, 0.035, 0.5]} />
        <meshStandardMaterial
          color="#183e68"
          metalness={0.58}
          roughness={0.2}
          emissive="#4a9eff"
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Central intelligence indicator */}
      <mesh ref={indicator} position={[0, 0.25, 0]}>
        <boxGeometry args={[0.22, 0.045, 0.22]} />
        <meshBasicMaterial color="#d9bc79" />
      </mesh>
      <pointLight position={[0, 0.52, 0]} color="#4a9eff" intensity={1.55} distance={3.2} decay={2} />

      {/* Four circuit rails around the compute surface */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 0.48, 0.19, 0]}>
            <boxGeometry args={[0.19, 0.025, 0.035]} />
            <meshBasicMaterial color="#4a9eff" />
          </mesh>
          <mesh position={[0, 0.19, side * 0.38]}>
            <boxGeometry args={[0.035, 0.025, 0.16]} />
            <meshBasicMaterial color="#c7a45c" />
          </mesh>
        </group>
      ))}

      {/* Small connector pins make the object read as a compute platform */}
      {Array.from({ length: 8 }, (_, index) => {
        const side = index < 4 ? -1 : 1;
        const offset = (index % 4) * 0.25 - 0.375;
        return (
          <mesh key={index} position={[side * 0.91, -0.2, offset]}>
            <boxGeometry args={[0.22, 0.035, 0.045]} />
            <meshStandardMaterial color="#8aa7c8" metalness={0.8} roughness={0.28} />
          </mesh>
        );
      })}
    </group>
  );
}
