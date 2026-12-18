# Phase 4.2 — AI Systems Network: Design and Engineering Masterclass

## 1. Design decision

The previous visual treated the center as a geodesic nucleus with orbital rings. That reads like a physics/astronomy instrument, not an AI engineer's portfolio. This revision changes the visual metaphor.

The new concept is an **AI Systems Network**:
- a central compute platform represents the intelligence layer;
- rectangular data frames establish a technical environment;
- project modules represent real systems;
- luminous paths and moving packets represent information flow;
- restrained pointer response and floating motion create depth.

It avoids the generic glowing brain, spinning planet, and atom/gyroscope motifs.

## 2. Research and references

The design direction was informed by:
- Three.js's official scene guide: animation belongs in a render loop, and `setAnimationLoop`/frame scheduling is preferable to arbitrary timers.
- React Three Fiber performance guidance: avoid state updates in render loops, reuse geometry/materials, and mutate Three.js objects inside `useFrame`.
- Spline's interactive 3D examples and its Elecctro/Lynksen customer story: 3D is most useful when it explains a complex technical product, not when it becomes an unrelated spectacle.
- Portfolio references such as Cameron McNab and Bruno Simon: interaction can make a portfolio memorable, but a fully navigable 3D world is excessive for a portfolio whose main purpose is to communicate engineering work clearly.

This portfolio uses the product-explainer approach: an interactive 3D hero plus conventional, accessible pages and links.

## 3. Files and responsibilities

| File | Responsibility |
|---|---|
| `config.ts` | Camera, speed, dimensions, and particle budgets |
| `nucleus.tsx` | Central compute platform and processor indicator |
| `rings.tsx` | Rectangular technical data frames, not orbital rings |
| `connections.tsx` | Curved data paths and moving packets |
| `nodes.tsx` | Project modules, hover feedback, project navigation |
| `particles.tsx` | Lightweight ambient depth |
| `intelligence-core.tsx` | Canvas, lighting, pointer response, visibility pause |
| `index.tsx` | Hydration-safe client boundary and static fallback |
| `app/globals.css` | Shared page entrance and visual styling |

## 4. How the motion works

### The render loop
React Three Fiber's `useFrame` runs once per rendered frame. It is used to update positions, rotations, and pulse locations directly. Do not call React `setState` inside `useFrame`; frequent React renders are unnecessary for 3D motion.

### Frame-rate-independent movement
Motion uses the frame delta in seconds. The same movement speed therefore works on displays with different refresh rates. Delta is capped to avoid a large jump after a tab has been inactive.

### Data packets
Each connection is a quadratic Bézier curve. A packet's progress moves from 0 to 1 over the curve. The curve is fixed; only the packet's position changes.

### Project nodes
Nodes occupy fixed network positions. They float subtly rather than orbiting. Hover increases their scale and emissive intensity. Clicking opens the corresponding case study. The ordinary project list remains the primary accessible navigation.

### Visibility and reduced motion
An IntersectionObserver pauses the render loop when the scene is outside the viewport. The user's reduced-motion preference leaves a still scene visible rather than replacing it with a different visual.

## 5. Hydration safety

The outer component renders the same wrapper and static SVG on the server and on the first browser render. A `useEffect` marks the component mounted; only then does the browser load the WebGL canvas. Browser-only APIs are not used to choose different initial markup.

If a hydration error appears:
1. stop all dev servers;
2. remove `.next`;
3. restart `npm run dev`;
4. hard-refresh the browser;
5. inspect the first console error if it remains.

## 6. Performance choices

- No new dependency.
- DPR is capped at 1.45.
- Particle count is capped at 110.
- Geometry is reused where possible.
- No post-processing/bloom pipeline.
- No physics engine, audio, or game controls.
- Render loop pauses when the canvas is off-screen.
- The fallback SVG and normal site navigation remain available if WebGL is unavailable.

## 7. Acceptance test

Run:
```powershell
npm run typecheck
npm run lint
npm run build
npm run dev
```

Then verify:
- the AI compute platform appears in the desktop hero;
- data modules are visible around it;
- blue/gold packets visibly travel along the links;
- modules gently float and respond to hover;
- clicking a module opens its case study;
- the whole website still works if WebGL is disabled;
- mobile layout remains readable;
- reduced motion shows a still visual;
- there is no hydration warning in the browser console.

Do not declare this phase complete until the browser test passes on the user's machine.
