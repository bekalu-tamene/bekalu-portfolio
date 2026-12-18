"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { core } from "./config";
import { Nucleus } from "./nucleus";
import { Rings } from "./rings";
import { ProjectNodes, type NodeProject } from "./nodes";
import { Connections, orbitPosition } from "./connections";

/**
 * IntelligenceCoreCanvas -- the full scene in one Canvas.
 *
 * Performance contract (spec s28):
 *   - DPR clamped to [1, tier dpr] -- never native 3x retina
 *   - frameloop pauses when the canvas is off-screen (Invisible)
 *   - mobile tier: no pulse lights, nucleus lattice kept, DPR 1.5
 *   - geometry budget: 1 icosahedron + 2 tori + N octahedra + 8 point
 *     spheres. No shaders, no post-processing.
 *
 * Interaction: the whole scene tilts gently toward the pointer
 * (damped, capped at maxTilt) -- a subtle "instrument responds to
 * you" cue, never a camera hijack.
 */

type Tier = "desktop" | "mobile";

function useTier(): Tier {
  const [tier, setTier] = useState<Tier>("desktop");
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setTier(mq.matches ? "mobile" : "desktop");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return tier;
}

/** Damped pointer-follow tilt on the whole scene group. */
function TiltGroup({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!group.current) return;
    // normalized pointer -1..1; camera at +Z so pointer.y -> tilt x
    const px = state.pointer.x;
    const py = state.pointer.y;
    target.current.x = py * core.interaction.maxTilt;
    target.current.y = px * core.interaction.maxTilt;
    const g = group.current;
    g.rotation.x += (target.current.x - g.rotation.x) / core.interaction.rotationDamp;
    g.rotation.y += (target.current.y - g.rotation.y) / core.interaction.rotationDamp;
  });

  return <group ref={group}>{children}</group>;
}

/** Stops the render loop while the canvas is off-screen (s28): the
 *  browser's IntersectionObserver watches the canvas's own element --
 *  no external container prop, no scroll listeners. */
function Invisible() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const el = gl.domElement.parentElement ?? gl.domElement;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFrameloop("always");
        } else {
          setFrameloop("never");
        }
      },
      { threshold: 0.0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [gl, setFrameloop]);
  return null;
}

export function IntelligenceCoreCanvas({
  projects,
}: {
  projects: NodeProject[];
}) {
  const tier = useTier();
  const pulseCount = tier === "desktop" ? core.pulses.count : 0;
  const dprMax = tier === "desktop" ? 2 : 1.5;

  return (
    <Canvas
      camera={{
        fov: core.camera.fov,
        position: core.camera.position,
        near: 0.1,
        far: 100,
      }}
      onCreated={({ camera }) => {
        // R3F v9 applies the camera prop at creation, but the fov
        // change only reaches the projection matrix after an explicit
        // update -- without this, the camera silently keeps the R3F
        // default 75deg fov and the scene renders/raycasts wider than
        // designed (verified by pixel-position measurement in the
        // Phase 4 verification run).
        const c = camera as THREE.PerspectiveCamera;
        if (c.isPerspectiveCamera && c.fov !== core.camera.fov) {
          c.fov = core.camera.fov;
          c.updateProjectionMatrix();
        }
      }}
      dpr={[1, dprMax]}
      frameloop="always"
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Invisible />
      <TiltGroup>
        <Nucleus />
        <Rings />
        <ProjectNodes projects={projects} />
        <Connections count={projects.length} pulses={pulseCount} />
      </TiltGroup>
    </Canvas>
  );
}

export { orbitPosition };
export type { NodeProject };
