"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { core } from "./config";

/**
 * Quiet rectangular data frames behind the compute module.
 * They provide depth and structure without orbiting/atomic symbolism.
 */
export function Rings({ motionEnabled = true }: { motionEnabled?: boolean }) {
  const frame = useRef<THREE.Group>(null);
  const geometries = useMemo(() => {
    const specs = [
      [2.5, 1.82, 0.018],
      [3.05, 2.06, 0.018],
    ];
    return specs.map(([width, height, depth]) => {
      const box = new THREE.BoxGeometry(width, height, depth);
      const edges = new THREE.EdgesGeometry(box);
      box.dispose();
      return edges;
    });
  }, []);

  useFrame((state, delta) => {
    if (!motionEnabled || !frame.current) return;
    const d = Math.min(delta, 0.05);
    frame.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.035;
    frame.current.rotation.x += core.motion.frameRotation * d;
  });

  return (
    <group ref={frame}>
      {geometries.map((geometry, index) => (
        <lineSegments
          key={index}
          geometry={geometry}
          position={[0, 0, -0.48 - index * 0.24]}
        >
          <lineBasicMaterial
            color={index === 0 ? "#4a9eff" : "#c7a45c"}
            transparent
            opacity={index === 0 ? 0.2 : 0.1}
          />
        </lineSegments>
      ))}
      {[-0.92, 0.92].map((y) => (
        <mesh key={y} position={[0, y, -0.28]}>
          <boxGeometry args={[3.45, 0.008, 0.008]} />
          <meshBasicMaterial color="#4a9eff" transparent opacity={0.24} />
        </mesh>
      ))}
    </group>
  );
}
