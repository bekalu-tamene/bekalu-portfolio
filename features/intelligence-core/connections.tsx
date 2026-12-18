"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { core } from "./config";

export const NODE_POSITIONS: [number, number, number][] = [
  [-1.72, 0.88, 0.18],
  [1.72, 0.88, -0.12],
  [-1.72, -0.88, -0.12],
  [1.72, -0.88, 0.18],
  [0, 1.58, -0.58],
  [0, -1.58, -0.58],
];

export function nodePosition(index: number): [number, number, number] {
  return NODE_POSITIONS[index % NODE_POSITIONS.length] ?? [0, 0, 0];
}

function DataLink({ index, motionEnabled }: { index: number; motionEnabled: boolean }) {
  const packet = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => {
    const [x, y, z] = nodePosition(index);
    const start = new THREE.Vector3(x, y, z);
    const end = new THREE.Vector3(x * 0.18, y * 0.18, 0.1);
    const control = new THREE.Vector3(x * 0.58, y * 0.62, z * 0.45 + 0.12);
    return new THREE.QuadraticBezierCurve3(start, control, end);
  }, [index]);

  useFrame((state) => {
    if (!packet.current) return;
    const t = motionEnabled
      ? (state.clock.elapsedTime * core.motion.pulseSpeed + index * 0.17) % 1
      : 0.45;
    packet.current.position.copy(curve.getPointAt(t));
    const material = packet.current.material as THREE.MeshBasicMaterial;
    material.opacity = 0.38 + Math.sin(t * Math.PI) * 0.58;
  });

  return (
    <>
      <mesh>
        <tubeGeometry args={[curve, 36, 0.008, 5, false]} />
        <meshBasicMaterial color={index % 2 === 0 ? "#4a9eff" : "#c7a45c"} transparent opacity={0.34} />
      </mesh>
      <mesh ref={packet}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color="#c9e8ff" transparent opacity={0.9} />
      </mesh>
    </>
  );
}

export function Connections({
  count,
  motionEnabled = true,
}: {
  count: number;
  motionEnabled?: boolean;
}) {
  return (
    <group>
      {Array.from({ length: Math.min(count, NODE_POSITIONS.length) }, (_, index) => (
        <DataLink key={index} index={index} motionEnabled={motionEnabled} />
      ))}
    </group>
  );
}
