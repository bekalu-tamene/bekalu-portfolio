/**
 * Visual system configuration.
 * The scene represents connected AI systems, not a physical atom or planet.
 */
export const core = {
  camera: {
    fov: 39,
    position: [0, 0.08, 6.15] as [number, number, number],
  },
  interaction: {
    maxTilt: 0.105,
    rotationDamp: 3.2,
  },
  nodes: {
    size: 0.19,
    floatAmplitude: 0.035,
    floatSpeed: 0.72,
  },
  motion: {
    coreRotation: 0.055,
    frameRotation: 0.018,
    pulseSpeed: 0.22,
    particleRotation: 0.008,
  },
  particles: {
    count: 110,
    radius: 3.65,
  },
} as const;
