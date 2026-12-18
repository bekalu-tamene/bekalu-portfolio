"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { core } from "./config";

/**
 * Nucleus -- the geodesic lattice at the center of the Intelligence
 * Core. An icosahedron rendered as wireframe lines + a faint inner
 * glow sphere, rotating at the slow instrument drift speed.
 *
 * Geometry cost: 1 icosahedron (42 vertices, detail 1) + 1 sphere
 * (16x12). No custom shaders, no post-processing.
 */
export function Nucleus() {
  const lattice = useRef<THREE.LineSegments>(null);
  const inner = useRef<THREE.Mesh>(null);

  // Edge geometry from the icosahedron: three's EdgesGeometry turns a
  // solid into its visible outline -- the "engineering lattice" look.
  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(core.nucleus.radius, core.nucleus.detail)),
    []
  );
  const glowGeometry = useMemo(
    () => new THREE.SphereGeometry(core.nucleus.radius * 0.965, 16, 12),
    []
  );

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.1); // clamp tab-switch spikes
    if (lattice.current) {
      lattice.current.rotation.y += core.nucleus.rotationSpeed * d;
      lattice.current.rotation.x += core.nucleus.rotationSpeed * 0.4 * d;
    }
    if (inner.current) {
      inner.current.rotation.y -= core.nucleus.rotationSpeed * 0.3 * d;
    }
  });

  return (
    <group>
      <lineSegments ref={lattice} geometry={edges}>
        <lineBasicMaterial
          color="#c7a45c"
          transparent
          opacity={0.85}
        />
      </lineSegments>
      <mesh ref={inner} geometry={glowGeometry}>
        <meshBasicMaterial
          color="#2f6fd4"
          transparent
          opacity={0.16}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}
