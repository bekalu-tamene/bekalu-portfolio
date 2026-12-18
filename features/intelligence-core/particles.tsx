"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { core } from "./config";

export function ParticleField({ motionEnabled = true }: { motionEnabled?: boolean }) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(core.particles.count * 3);
    let seed = 947;
    const random = () => {
      seed = (seed * 48271) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < core.particles.count; i += 1) {
      const radius = 2.1 + random() * (core.particles.radius - 2.1);
      const angle = random() * Math.PI * 2;
      const height = (random() - 0.5) * 3.2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = height;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }

    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return result;
  }, []);

  useFrame((_, delta) => {
    if (!motionEnabled || !points.current) return;
    const d = Math.min(delta, 0.05);
    points.current.rotation.y += core.motion.particleRotation * d;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#8dcaff"
        size={0.014}
        sizeAttenuation
        transparent
        opacity={0.56}
        depthWrite={false}
      />
    </points>
  );
}
