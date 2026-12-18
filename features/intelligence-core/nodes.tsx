"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { core } from "./config";
import { orbitPosition } from "./connections";

/** What the scene needs to know about one project (s26: nodes are
 * content-driven; the homepage passes registry data in as props). */
export interface NodeProject {
  slug: string;
  title: string;
  color: string; // per-project accent within the brand blues
}

/**
 * ProjectNodes -- one octahedron per project on its own orbital plane.
 * Each node:
 *   - orbits at a constant angular speed on an inclined plane,
 *   - is a pointer target: hover/selected brightens and enlarges it,
 *   - "clicking ... may offer a normal link to its case study" -- we
 *     open the case study in a new tab (never required for navigation;
 *     every project stays reachable via normal links, s26).
 */
export function ProjectNodes({ projects }: { projects: NodeProject[] }) {
  const count = projects.length;
  return (
    <>
      {projects.map((project, i) => (
        <Node
          key={project.slug}
          project={project}
          index={i}
          count={count}
        />
      ))}
    </>
  );
}

export function Node({
  project,
  index,
  count,
}: {
  project: NodeProject;
  index: number;
  count: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [selected, setSelected] = useState(false);

  const baseScale = core.nodes.size;
  const active = hovered || selected;

  useFrame((state) => {
    if (!mesh.current) return;
    // the shared orbit math: one function feeds Node, Connection,
    // and Pulse -- they can never disagree (see connections.tsx)
    const [x, y, z] = orbitPosition(index, count, state.clock.elapsedTime);
    mesh.current.position.set(x, y, z);

    // scale responds to hover/selection with damped easing
    const target = active ? baseScale * 1.6 : baseScale;
    mesh.current.scale.lerp(
      { x: target, y: target, z: target } as THREE.Vector3,
      0.15
    );
  });

  return (
    <mesh
      ref={mesh}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        setSelected(true);
        // normal link to the case study in a new tab; scene keeps running
        window.open(`/work/${project.slug}`, "_blank", "noopener");
        setTimeout(() => setSelected(false), 400);
      }}
    >
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshBasicMaterial color={project.color} />
    </mesh>
  );
}
