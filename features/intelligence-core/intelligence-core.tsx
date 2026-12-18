"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { core } from "./config";
import { Nucleus } from "./nucleus";
import { Rings } from "./rings";
import { ProjectNodes, type NodeProject } from "./nodes";
import { Connections } from "./connections";
import { ParticleField } from "./particles";

function SceneMotion({
  children,
  motionEnabled,
}: {
  children: React.ReactNode;
  motionEnabled: boolean;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!motionEnabled || !group.current) return;
    const damp = Math.min(delta * core.interaction.rotationDamp, 1);
    const targetX = state.pointer.y * core.interaction.maxTilt;
    const targetY = state.pointer.x * core.interaction.maxTilt;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, damp);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, damp);
  });

  return <group ref={group}>{children}</group>;
}

function PauseWhenOffscreen({ motionEnabled }: { motionEnabled: boolean }) {
  const setFrameloop = useThree((state) => state.setFrameloop);
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const target = gl.domElement.parentElement ?? gl.domElement;
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) {
        setFrameloop("never");
      } else {
        setFrameloop(motionEnabled ? "always" : "demand");
      }
    }, { threshold: 0.01 });

    observer.observe(target);
    return () => observer.disconnect();
  }, [gl, motionEnabled, setFrameloop]);

  return null;
}

function StaticCanvasFallback() {
  return (
    <svg viewBox="0 0 520 420" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="ai-fallback-glow">
          <stop offset="0" stopColor="#4a9eff" stopOpacity=".3" />
          <stop offset="1" stopColor="#4a9eff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="260" cy="210" rx="220" ry="170" fill="url(#ai-fallback-glow)" />
      <g stroke="#4a9eff" strokeOpacity=".38" strokeWidth="1.5">
        <path d="M110 105 260 205 410 105M110 315 260 215 410 315M260 205V70M260 215V350" />
        <path d="M110 105V315M410 105V315" strokeOpacity=".18" />
      </g>
      <g fill="#102744" stroke="#4a9eff" strokeWidth="2">
        <rect x="75" y="80" width="70" height="50" rx="5" />
        <rect x="375" y="80" width="70" height="50" rx="5" />
        <rect x="75" y="290" width="70" height="50" rx="5" />
        <rect x="375" y="290" width="70" height="50" rx="5" />
      </g>
      <rect x="190" y="145" width="140" height="130" rx="10" fill="#102744" stroke="#c7a45c" strokeWidth="2" />
      <rect x="220" y="178" width="80" height="64" rx="5" fill="#174577" stroke="#4a9eff" />
      <path d="M240 210h40M260 190v40" stroke="#d9bc79" strokeWidth="3" />
    </svg>
  );
}

export function IntelligenceCoreCanvas({
  projects,
  motionEnabled,
}: {
  projects: NodeProject[];
  motionEnabled: boolean;
}) {
  return (
    <Canvas
      camera={{
        fov: core.camera.fov,
        position: core.camera.position,
        near: 0.1,
        far: 30,
      }}
      dpr={[1, 1.45]}
      frameloop={motionEnabled ? "always" : "demand"}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      fallback={<StaticCanvasFallback />}
      style={{ position: "absolute", inset: 0, pointerEvents: "auto" }}
      onCreated={({ gl, camera }) => {
        gl.setClearColor("#080d18", 0);
        camera.lookAt(0, 0, 0);
      }}
    >
      <PauseWhenOffscreen motionEnabled={motionEnabled} />
      <fog attach="fog" args={["#080d18", 6.5, 12]} />
      <ambientLight intensity={0.68} />
      <directionalLight position={[3, 4, 5]} color="#b7d8ff" intensity={1.15} />
      <pointLight position={[-3, 1, 2]} color="#4a9eff" intensity={1.4} distance={8} />
      <pointLight position={[2, -2, -2]} color="#c7a45c" intensity={0.75} distance={7} />

      <SceneMotion motionEnabled={motionEnabled}>
        <ParticleField motionEnabled={motionEnabled} />
        <Rings motionEnabled={motionEnabled} />
        <Connections count={Math.min(projects.length, 6)} motionEnabled={motionEnabled} />
        <Nucleus motionEnabled={motionEnabled} />
        <ProjectNodes projects={projects} motionEnabled={motionEnabled} />
      </SceneMotion>
    </Canvas>
  );
}
