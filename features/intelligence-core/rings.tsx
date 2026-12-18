"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { core } from "./config";

/**
 * Rings -- the two thin gold gyroscope rings. Each is a torus with a
 * tube radius of ~2% of its main radius (a line in space, not a
 * donut), tilted at its fixed inclination and counter-rotating slowly.
 * They are what makes the core read as an instrument rather than a
 * shape.
 */
export function Rings() {
  const group = useRef<(THREE.Group | null)[]>([]);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.1);
    for (let i = 0; i < core.rings.length; i++) {
      const g = group.current[i];
      if (!g) continue;
      g.rotation.y += core.rings[i]!.speed * d;
    }
  });

  return (
    <>
      {core.rings.map((ring, i) => (
        <group
          key={i}
          ref={(el) => {
            group.current[i] = el;
          }}
          rotation={[ring.tilt, 0, 0]}
        >
          <mesh>
            <torusGeometry args={[ring.radius, 0.022, 8, 128]} />
            <meshBasicMaterial color="#c7a45c" transparent opacity={0.55} />
          </mesh>
          {/* one small gold marker riding each ring -- an instrument
              bearing, giving the slow rotation something to track */}
          <mesh position={[ring.radius, 0, 0]}>
            <sphereGeometry args={[0.035, 12, 8]} />
            <meshBasicMaterial color="#d9bc79" />
          </mesh>
        </group>
      ))}
    </>
  );
}
