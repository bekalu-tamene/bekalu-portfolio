"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { core } from "./config";
import { nodePosition } from "./connections";

export interface NodeProject {
  slug: string;
  title: string;
  color: string;
}

function ProjectNode({
  project,
  index,
  motionEnabled,
}: {
  project: NodeProject;
  index: number;
  motionEnabled: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const [active, setActive] = useState(false);
  const [x, baseY, z] = nodePosition(index);

  useFrame((state, delta) => {
    const object = group.current;
    if (!object) return;

    const elapsed = state.clock.elapsedTime;
    const targetScale = active ? 1.2 : 1;
    const scale = THREE.MathUtils.damp(
      object.scale.x,
      targetScale,
      10,
      Math.min(delta, 0.05),
    );
    object.scale.setScalar(scale);

    if (motionEnabled) {
      object.position.y = baseY + Math.sin(elapsed * 1.15 + index * 0.8) * 0.045;
      object.rotation.y += Math.min(delta, 0.05) * (active ? 0.75 : 0.24);
      object.rotation.x = Math.sin(elapsed * 0.65 + index) * 0.035;
    } else {
      object.position.y = baseY;
      object.rotation.set(0, 0, 0);
    }
  });

  const color = project.color || (index % 2 === 0 ? "#4a9eff" : "#c7a45c");

  return (
    <group
      ref={group}
      position={[x, baseY, z]}
      onPointerOver={(event) => {
        event.stopPropagation();
        setActive(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setActive(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(event) => {
        event.stopPropagation();
        window.location.assign(`/work/${project.slug}`);
      }}
    >
      {/* Compact AI service module: a base, raised compute plate and status light. */}
      <mesh>
        <boxGeometry args={[0.34, 0.24, 0.3]} />
        <meshStandardMaterial
          color="#0b1728"
          metalness={0.78}
          roughness={0.3}
          emissive={color}
          emissiveIntensity={active ? 0.32 : 0.12}
        />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[0.22, 0.035, 0.19]} />
        <meshStandardMaterial
          color="#173b61"
          metalness={0.58}
          roughness={0.22}
          emissive={color}
          emissiveIntensity={active ? 1.5 : 0.62}
        />
      </mesh>
      <mesh position={[0, 0.155, 0]}>
        <boxGeometry args={[0.055, 0.012, 0.055]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[0, -0.135, 0]}>
        <boxGeometry args={[0.4, 0.018, 0.35]} />
        <meshBasicMaterial color={color} transparent opacity={active ? 0.82 : 0.42} />
      </mesh>
      <pointLight
        color={color}
        intensity={active ? 0.8 : 0.24}
        distance={1.1}
        decay={2}
      />
    </group>
  );
}

export function ProjectNodes({
  projects,
  motionEnabled = true,
}: {
  projects: NodeProject[];
  motionEnabled?: boolean;
}) {
  return (
    <>
      {projects.slice(0, 6).map((project, index) => (
        <ProjectNode
          key={project.slug}
          project={project}
          index={index}
          motionEnabled={motionEnabled}
        />
      ))}
    </>
  );
}
