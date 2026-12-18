"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { core } from "./config";

/**
 * Connections -- the hairline from the nucleus to each node, plus the
 * pulse lights that travel them. The line must follow its moving node,
 * so the SAME orbital math as Node lives here, shared through one
 * small helper (the spec's "technical lines and restrained data
 * movement").
 *
 * R3F note: a three.js Line object is mounted with <primitive> (NOT
 * <line>, which TypeScript resolves to the SVG element and R3F then
 * mis-mounts). geometry/material are created imperatively and reused
 * for the scene's lifetime.
 */

/** One orbital position at time t -- the single source of orbit math,
 * used by both Node and Connection so they never disagree. */
export function orbitPosition(
  index: number,
  count: number,
  t: number
): [number, number, number] {
  const inclination =
    core.nodes.inclinations[index % core.nodes.inclinations.length] ?? 0.35;
  const distance = core.nodes.baseDistance + index * core.nodes.spread;
  const phase = (index / Math.max(count, 1)) * Math.PI * 2;
  const angle = phase + t * core.nodes.speed;
  const x = Math.cos(angle) * distance;
  const z = Math.sin(angle) * distance;
  const y = Math.sin(angle) * distance * Math.sin(inclination);
  return [x, y, z];
}

/** Pulses are tiny lights traveling along node-to-nucleus lines. */
function Pulse({
  index,
  count,
  offset,
}: {
  index: number; // which node's line this pulse travels
  count: number;
  offset: number; // 0..1 start position on the line
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    const [nx, ny, nz] = orbitPosition(index, count, t);
    // progress along the line, looping
    const p = (t * core.pulses.speed + offset) % 1;
    m.position.set(nx * p, ny * p, nz * p);
    // fade in/out near the ends so pulses appear/disappear softly
    const mat = m.material as THREE.MeshBasicMaterial;
    mat.opacity = Math.sin(p * Math.PI) * 0.9;
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[0.02, 8, 6]} />
      <meshBasicMaterial color="#4a9eff" transparent opacity={0.8} />
    </mesh>
  );
}

export function Connections({
  count,
  pulses,
}: {
  count: number; // number of nodes
  pulses: number; // how many pulse lights total (0 on mobile)
}) {
  // one reusable Line object per connection, created once
  const lines = useMemo(
    () =>
      Array.from({ length: count }, () => {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array(6), 3)
        );
        const material = new THREE.LineBasicMaterial({
          color: new THREE.Color("#4a9eff"),
          transparent: true,
          opacity: 0.28,
        });
        const line = new THREE.Line(geometry, material);
        line.frustumCulled = false; // endpoints move every frame
        return line;
      }),
    [count]
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line) continue;
      const [x, y, z] = orbitPosition(i, count, t);
      const attr = line.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      // nucleus (0,0,0) -> node (x,y,z)
      arr[3] = x;
      arr[4] = y;
      arr[5] = z;
      attr.needsUpdate = true;
    }
  });

  // distribute the pulse lights over the lines deterministically
  const pulseAssignments = useMemo(() => {
    const list: { index: number; offset: number }[] = [];
    for (let p = 0; p < pulses; p++) {
      list.push({
        index: p % count,
        offset: (p / pulses) * 0.85,
      });
    }
    return list;
  }, [pulses, count]);

  return (
    <>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
      {pulseAssignments.map((p, i) => (
        <Pulse key={i} index={p.index} count={count} offset={p.offset} />
      ))}
    </>
  );
}
