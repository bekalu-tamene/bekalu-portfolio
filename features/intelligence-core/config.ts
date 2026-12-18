/**
 * Intelligence Core -- static visual parameters.
 *
 * The 3D identity concept (spec s25): a central engineered structure,
 * not a generic globe or AI brain. Ours reads as a precision
 * instrument -- an armillary:
 *
 *   NUCLEUS      geodesic icosahedron lattice (engineering, not organic)
 *   RINGS        two thin gold gyroscope rings at fixed inclinations
 *   NODES        project octahedra on distinct orbital planes
 *   LINES        hairline connections from nucleus to each node
 *   PULSES       small lights traveling the lines (restrained data
 *                movement -- desktop only)
 *
 * Numbers live here in ONE place: the scene components read them, so
 * tuning "slow", "fewer", "cheaper" means editing this file only.
 */

export const core = {
  nucleus: {
    detail: 1, // icosahedron subdivisions: 1 = 42 vertices, cheap
    radius: 1,
    rotationSpeed: 0.12, // rad/s: slow instrument drift, not a spin
  },
  rings: [
    { radius: 1.55, tilt: Math.PI / 2.8, speed: 0.08 },
    { radius: 1.9, tilt: -Math.PI / 3.4, speed: -0.05 },
  ],
  nodes: {
    // Node orbital radii must stay INSIDE the camera frustum and big
    // enough to click: at camera z 5.2 / fov 42 the visible half-width
    // at the origin plane is ~2.0 world units. Orbits at 1.4-1.9 keep
    // nodes on-screen the whole cycle and project to 20-27px targets.
    baseDistance: 1.4,
    spread: 0.25, // additional distance per node (staggered shells)
    size: 0.15, // ~21px on a 662px canvas: clearly visible, human-clickable
    speed: 0.07, // rad/s: one full orbit ~90s -- a slow instrument drift,
                 // and a target a human can actually land a click on
                 // (measured in the Phase 4 runtime verification)
    // distinct orbital planes; amplitudes large enough that nodes sweep
    // a visible Y band (not a flat line) -- reads as orbiting shells.
    inclinations: [0.55, -0.75, 1.05, -0.45, 0.65, -0.95] as number[],
  },
  pulses: {
    count: 8, // total lights alive at once (desktop only)
    speed: 0.55, // fraction of its line traveled per second
  },
  camera: { fov: 42, position: [0, 0.35, 5.2] as [number, number, number] },
  interaction: {
    rotationDamp: 2.6, // pointer-follow responsiveness (lower = calmer)
    maxTilt: 0.28, // radians the scene may tilt toward the pointer
  },
} as const;
