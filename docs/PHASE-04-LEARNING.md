# PHASE 4 MASTER CLASS
## The 3D Intelligence Core and Motion System -- explained from zero

> **How to use this master class.** Read it with the project open in
> your editor. Every code snippet below is copied from the *real*
> files now in your project -- nothing is hypothetical. When a section
> says "open X", open X. This phase touches GPU code, and the only way
> the concepts stick is watching the real files match the explanation.
>
> Prerequisites: the Phase 1 document (server/client components) and
> the Phase 3 document (the component layer, the hero). Phase 4 hangs
> its canvas inside the Phase 3 hero and follows its design law.

---

# PART 1 -- THE BIG PICTURE (read this first)

## 1.1 What problem does Phase 4 solve?

After Phase 3 the site was complete but flat: a beautifully composed,
static document. The master specification demands one more layer: a
**distinctive 3D identity** -- an "Intelligence Core" -- plus
controlled motion, without compromising one line of what Phase 3
built. So Phase 4 adds exactly two things:

1. **A 3D scene in the hero**: the Intelligence Core -- an engineered
   instrument, not a decoration.
2. **A motion system**: section reveals, and the scene's own
   restrained movement.

And it adds them under one hard constraint, repeated in the spec more
than any other: **the site must remain fully usable if the 3D layer
disappears.** Not "degrades gracefully" -- *usable*. Every design
decision in this phase derives from that sentence.

## 1.2 The concept (read this before any code)

The spec's visual brief (s25) says: *"a central intelligent energy
structure... metallic/gold and electric-blue elements... connected
nodes representing engineering projects... do not create a generic
spinning globe or generic AI brain."*

Generic 3D-AI look, in the wild: a glowing wireframe sphere, or a
pulsing "brain," floating particles, bloom glow everywhere. Our
answer is drawn from the Phase 3 design law (*lines, not boxes* -- the
site reads as an engineering document). A document has instruments in
it. So the core is an **armillary** -- the brass instrument with
nested rings astronomers used:

```
                 NUCLEUS     a geodesic icosahedron lattice (gold)
                 RINGS       two thin gold gyroscope rings, tilted,
                             counter-rotating, each carrying a marker
                 NODES       your projects as blue octahedra,
                             orbiting on inclined planes
                 LINES       hairlines nucleus -> node
                 PULSES      small blue lights traveling the lines
```

It says: *instrument, orchestration, precision* -- the three ideas
the spec asked for -- and it looks like nothing in a template gallery.

## 1.3 The cast of characters (9 files)

| File | Responsibility |
|---|---|
| `features/intelligence-core/config.ts` | Every number of the scene in ONE place (radii, speeds, camera) |
| `.../nucleus.tsx` | The geodesic lattice + faint inner glow |
| `.../rings.tsx` | The two gyroscope rings with markers |
| `.../nodes.tsx` | Project octahedra: orbit + hover + click -> case study |
| `.../connections.tsx` | The orbit math + hairlines + pulses |
| `.../intelligence-core.tsx` | The R3F `<Canvas>`: camera, tiers, tilt, pause |
| `.../index.tsx` | The boundary: WebGL/reduced-motion probe, static fallback |
| `components/ui/reveal.tsx` | Section reveals (IntersectionObserver + CSS) |
| `app/page.tsx` + `globals.css` | Hero integration + motion CSS |

Note the folder: `features/intelligence-core/` -- a **feature**, not a
scattered set of components. The whole 3D identity lives in one
deletable folder. That is not an accident: if you ever decide to
retire the 3D layer, you delete one directory and the site returns to
its Phase 3 state. Architecture as a safety plan.

## 1.4 The technology decision (and why it is this small)

The spec lists a menu (Three.js, R3F, Drei, GSAP, Motion...) and
explicitly warns: *"do not blindly install every library"* (s20). What
Phase 4 actually installed:

| Considered | Installed? | Reason |
|---|---|---|
| `three` | YES | The engine. No alternative worth considering. |
| `@react-three/fiber` | YES | Lets the scene be React components, hooks, props -- matches the codebase's whole philosophy. |
| `@types/three` | YES (dev) | TypeScript safety on the three API. |
| `drei` | NO | Its helpers (OrbitControls, environments, loaders) solve problems this scene does not have. ~600KB avoided. |
| `gsap` / `motion` | NO | See 1.5. |
| postprocessing | NO | Bloom/glow effects are exactly the "AI look" the spec bans, and cost GPU budget. |

**Total: 2 runtime packages.** The scene uses raw `three` geometry
and materials through R3F's declarative JSX.

## 1.5 Why no animation library? (the decision to be able to defend)

The spec says "GSAP **or** Motion **based on actual requirements**"
(s27). We audited the requirements and found exactly TWO motion
problems:

| Problem | Belongs to | Best tool |
|---|---|---|
| The 3D scene moves | three's render loop | R3F `useFrame` -- already installed |
| DOM sections appear on scroll | the document | IntersectionObserver + CSS transition |

A library like GSAP shines when you need timelines, easing
orchestration, scrubbing -- none of which this restrained design uses
(remember: s27 bans "constant movement everywhere"). Each motion we
needed is ~15 lines with platform features. Zero new dependencies.
When Phase 5+ adds scroll-linked 3D transitions (if it does), THAT is
the moment to reconsider -- with a reason, per file, in a commit
message.

---

# PART 2 -- THE SCENE, PIECE BY PIECE

## 2.1 Open `config.ts` -- the scene's control panel

Every number that shapes the scene lives here: nucleus radius and
drift speed, ring radii and tilts, node orbit radii, node size and
speed, pulse count, camera position and fov. The components only
READ. Why this matters to you as an owner: when the scene "feels too
slow" or "nodes are too small," the fix is a one-number edit in one
file -- not a hunt through five components. This is the same
"one source of truth" move as `lib/site.ts` in Phase 3, applied to
geometry.

Two numbers have hard-won comments. Read them; they encode real
debugging:

- Node orbital radius vs the camera **frustum** (the pyramid of
  visible space): with fov 42 and camera at z=5.2, the visible
  half-width at the origin is tan(21deg)*5.2 ~= 2.0 world units.
  The first version put orbits at 2.35 -- **outside the pyramid**:
  nodes swung off-screen for most of their cycle. The fix: orbits at
  1.4-1.9, inside.
- Node speed: 0.07 rad/s (one orbit ~90 seconds). The first version
  ran 0.16 -- measurably too fast to click (see Part 6). "Subtle
  orbiting" in the spec is also a usability number, not an adjective.

## 2.2 Open `nucleus.tsx` -- the geodesic lattice

The nucleus is an **icosahedron** -- the 20-sided Platonic solid --
rendered as its own *edge skeleton*:

```ts
const edges = useMemo(
  () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1, 1)),
  []
);
```

`EdgesGeometry` converts any solid into the line segments of its
visible edges -- one call replaces "how do I draw only the wireframe
part." `detail: 1` subdivides each face once: 42 vertices, a geodesic
look (each subdivision is 4x the geometry, so 2 would already be
wasteful).

Then a faint inner sphere (`opacity 0.16, BackSide`) gives the
interior a blue depth glow *without any postprocessing filter* -- the
material trick, not a shader.

`useFrame((_, delta) => ...)` rotates it slowly. `delta` (seconds
since last frame) means the speed is frame-rate independent: on a
144Hz monitor and a 30fps phone the drift per SECOND is identical.
The `Math.min(delta, 0.1)` clamp is a real bug-fix: when you switch
browser tabs, `delta` spikes to seconds and unclamped animations
teleport.

## 2.3 Open `rings.tsx` -- the gyroscope signature

Each ring is a `torusGeometry` with tube radius 0.022 (2.2% of the
ring radius -- a line in space, not a donut), tilted at a fixed angle
(`rotation={[ring.tilt, 0, 0]}`), rotating at its own slow speed --
one clockwise, one counter-clockwise (`speed: -0.05`). The marker
sphere riding each ring gives the eye something to track -- a
bearing, not a blur. Two rings, ~2KB of geometry, and the core reads
as an instrument instead of a shape. **Restraint is the design.**

## 2.4 Open `nodes.tsx` -- your projects, in orbit

This component is where the spec's s26 ("nodes represent projects,
added through content") becomes code. The scene receives:

```ts
export interface NodeProject {
  slug: string;   // -> /work/<slug> on click
  title: string;  // identity
  color: string;  // per-project accent within the brand blues
}
```

...and the HOMEPAGE builds that list from the registry
(`app/page.tsx`):

```tsx
const sceneProjects: NodeProject[] = projects.map((p, i) => ({
  slug: p.slug,
  title: p.title,
  color: nodeColors[i % nodeColors.length],
}));
<IntelligenceCore projects={sceneProjects} />
```

No project is named inside the scene. Phase 5 adds a project to
`content/projects/`, the registry finds it, and a node appears.
**Zero scene edits.** That is the whole promise of the content-first
architecture, now paid off in 3D.

Each node: an octahedron, `meshBasicMaterial` (unlit -- it glows
against the dark, and costs no lighting computation), positioned
every frame by the shared orbit math, hover/selected -> scale x1.6,
click -> `window.open('/work/'+slug)`. Note what clicking does NOT do:
it is not required for navigation (every project is one scroll away in
the index rows -- the spec's hard rule). The 3D interaction is a
delight, not a dependency.

## 2.5 Open `connections.tsx` -- one math, many users

The orbit equation lives in ONE exported function:

```ts
export function orbitPosition(index, count, t): [x, y, z]
```

Node uses it to move the mesh; Connection uses it to re-draw its
hairline's endpoint; Pulse uses it to know where along the line it is.
One function, three consumers, impossible to disagree. (The first
draft had the math duplicated in two files -- the exact bug class
this refactor prevents.)

The hairlines are `THREE.Line` objects mounted via `<primitive
object={line} />` -- R3F's escape hatch for imperatively-created three
objects (with `frustumCulled = false` because the endpoint moves
every frame; otherwise three would skip drawing lines whose cached
bounding box drifted out of view). The pulses are tiny spheres whose
opacity follows `Math.sin(p * PI)` -- they fade in at the nucleus,
out at the node: data that *travels* rather than data that *blinks*.

## 2.6 Open `intelligence-core.tsx` -- the canvas assembly

Five decisions in this file, each with a comment explaining itself.
The three that matter most:

**Decision 1 -- the camera guard.** R3F v9 takes `camera` props at
creation, but the **fov** only reaches the projection matrix after
`updateProjectionMatrix()`. Without the guard in `onCreated`, the
camera silently keeps R3F's default 75deg: the scene renders ~1.8x
wider than designed, orbits fall outside the frustum, and raycasts
miss. This is not theory -- it is the bug that consumed hours of this
phase, found by measuring where a known-position box actually
rendered on screen (Part 6). The guard is 5 lines and it is the
single most load-bearing snippet in the feature.

**Decision 2 -- tiers.** A `matchMedia("(max-width: 767px)")`
listener switches `tier` between desktop and mobile. Desktop: pulses
on, DPR up to 2. Mobile: **no pulse lights**, DPR capped at 1.5 --
the core stays, the ornament goes. The spec's "simplify on mobile"
(s29) as one switch.

**Decision 3 -- the render loop pauses.** The `Invisible` component
observes the canvas with an IntersectionObserver and calls
`setFrameloop("never")` when it is off-screen. Scroll to the footer
and the GPU stops working entirely; scroll back and it resumes.
Zero-GPU-idle-drain, the spec's "avoid unnecessary rendering loops"
(s28), in 15 lines.

Also here: the `TiltGroup` -- the whole scene leans up to 0.28 rad
toward the pointer, position damped through division by 2.6 (never a
spring, never a snap). The instrument responds to you; it does not
dance.

---

# PART 3 -- THE BOUNDARY: making the 3D OPTIONAL

## 3.1 Open `index.tsx` -- the decision tree

This is the file that enforces "usable without the 3D":

```
prefers-reduced-motion?  ──────┐
WebGL missing?           ──────┤──> StaticCoreMark (inline SVG)
                              │
otherwise                ──────┴──> IntelligenceCoreCanvas
                                  (next/dynamic, ssr:false)
```

The probe runs in a `requestAnimationFrame` (not synchronously in
the effect -- the lint rule against cascading renders exists for a
reason, and deferring the one state commit to the next frame is the
sanctioned pattern). The WebGL probe itself is 10 lines: try
`getContext("webgl2")`, then `"webgl"`, and -- the polite detail --
use the `WEBGL_lose_context` extension to destroy the probe context
so it does not leak a GPU context just to answer a yes/no question.

## 3.2 The static mark is a *drawing*, not a blank

The fallback is not "nothing" -- it is the same instrument, drawn in
2D: inline SVG, hexagon lattice with triangulation, two orbital
ellipses at the same tilts as the 3D rings, four node dots, four
hairlines. It is ALSO the loading state of the dynamic import. So the
sequence a reduced-motion visitor sees is: SVG mark... and stays.
The sequence a normal visitor sees: SVG mark -> swap to canvas when
the chunk is ready. **The handoff is invisible** because both states
look like the same object. That is what a designed fallback means
(the spec: "provide a static visual fallback" -- s28 -- and it should
look intentional, not disabled).

## 3.3 `next/dynamic`, ssr:false -- and the ONE trap we hit

`IntelligenceCoreCanvas` is loaded with `next/dynamic` +
`ssr: false`: three.js never runs on the server, and the ~150KB
chunk loads AFTER first paint -- the hero text is readable before any
GPU work begins ("load lazily," s28; "avoid blocking access to the
page," s28).

The trap (documented in Part 6, fixed in the hero markup): the R3F
canvas ended up inside a CSS-masked element (the blueprint-grid
backdrop), and headless Chromium refused to composite the WebGL
output inside a mask context -- canvas present, buffer sized, zero
pixels. The fix is architectural and worth memorizing:

> **A WebGL canvas and CSS mask-image must be SIBLINGS, never
> parent/child.**

In `app/page.tsx` the hero is now: a masked `.blueprint-grid` backdrop
DIV (aria-hidden), and beside it the canvas container -- same visual,
no fragile nesting.

## 3.4 Zero layout shift, by reservation

The hero reserves the scene's box with plain CSS
(`h-[70%] max-h-[560px]`), and the canvas absolutely fills it. Before,
during, and after hydration, the hero occupies identical pixels -- the
runtime suite measures hero height across hydration and found
665.94px -> 665.94px. "Avoid causing layout shifts" (s28) measured,
not claimed.

---

# PART 4 -- THE MOTION SYSTEM (the DOM half)

## 4.1 Open `components/ui/reveal.tsx` -- 30 lines, three technologies

Section reveals in Phase 3's pages were static. Phase 4 adds the
spec's "controlled section reveals" (s27) with a deliberate division
of labor:

| Technology | Role | Why it |
|---|---|---|
| IntersectionObserver | detects WHEN a section crosses 75% of viewport depth | async, no scroll listeners, no scroll hijack |
| `data-revealed` attribute | the single bit of state JS writes | DOM state without re-rendering React |
| CSS `transition` | the actual movement | `prefers-reduced-motion` kills it FOR FREE (the global rule from Phase 1) |

The reveal is one quiet upshift: 12px translate + opacity, 450ms, the
site's soft ease. Once revealed, `io.disconnect()` -- it never
re-hides when you scroll up (re-hiding is the "the page flickers when
I scroll" bug every over-animated site has).

And note what does NOT animate: the hero. Text that moves on entry
delays reading; the spec bans "long page-loading animations" and
"animations that delay navigation" (s27). The hero is instant; the
*instrument* beside it moves.

## 4.2 The motion budget of this site (the whole thing)

| Motion | Where | Trigger |
|---|---|---|
| Core drift (nucleus, rings, nodes, pulses) | hero canvas | continuous, 60fps, pauses off-screen |
| Scene tilt toward pointer | hero canvas | pointermove, damped |
| Node hover scale | hero canvas | pointer over node |
| Section reveal | all pages' sections | once, on scroll-in |

Four motions. Total. Compare any template site's Lighthouse trace
and ask where its 40 animations were when the battery hit 20%.

---

# PART 5 -- PERFORMANCE AND GPU REALITY (the numbers)

The spec's s28 is a list of "musts." Here is each, as built:

| Requirement | Implementation | Measured/verified |
|---|---|---|
| Load lazily | next/dynamic ssr:false | hero paints before the chunk loads |
| No large bundles | three only, no drei/postprocessing | ~150KB gz vs ~600KB+ with drei |
| Limited geometry | 1 icosa + 2 tori + N octahedra + 8 pulse spheres | all primitives, no models |
| No unneeded render loops | IntersectionObserver -> frameloop never | loop stops off-screen |
| WebGL unavailable -> graceful | probe -> static SVG mark | runtime-verified (canvas=0, svg=1) |
| Static fallback | StaticCoreMark | same test |
| Simplify on mobile | tier switch: no pulses, DPR 1.5 | runtime-verified on 375px |
| Never block the page | reserved box, no CLS | hero height identical pre/post hydration |
| No layout shifts | CSS reservation | 665.94px == 665.94px |

One GPU reality worth internalizing: **every WebGL pixel costs
forever while the loop runs.** A static image costs once. That is why
the loop pauses off-screen, DPR is clamped (a 3x-retina screen
renders 9x the pixels of 1x; we cap at 2x/1.5x), materials are
unlit `meshBasicMaterial`, and there are no postprocessing passes.
The scene's entire draw cost is roughly: 42 lattice lines + 2 tori +
3-6 octahedra + 8 tiny spheres. That is a scene a 2015 phone can
hold at 60fps.

---

# PART 6 -- THE DEBUGGING SAGA (read this twice; it is the real curriculum)

Phase 4's implementation was smooth. Phase 4's VERIFICATION found
four bugs, each teaching a transferable lesson. They are why this
phase took the time it did -- and they are the part of this document
most worth rereading in six months.

**Bug 1: `aria-label` on a three mesh crashed the scene.** An
`aria-label` prop on R3F's `<mesh>` looked like accessibility
goodness; R3F's reconciler instead tried to `setAttribute` on the
three object and the whole scene threw `Cannot set properties of
undefined`. Lesson: **props on R3F elements are three.js properties,
not DOM properties.** ARIA belongs on HTML, not on geometry. (The
scene's accessibility story: it is decorative content -- the real
navigation is the HTML index rows.)

**Bug 2: the fov was silently 75, not 42.** Symptom: nodes rendered
where the math said they should not be, and every calculated click
missed. Diagnosis (the transferable technique): place a box at a
KNOWN world position, screenshot, measure its actual pixel offset
from center: 1.0 world unit = 97px instead of 174px -> effective fov
~75deg -> the R3F default had survived. The `camera` prop sets
parameters at creation, but fov only reaches the projection matrix
after `updateProjectionMatrix()`. Hence the `onCreated` guard. Rule:
**never trust a camera you did not measure.**

**Bug 3: the canvas rendered nothing inside the masked backdrop.**
Symptom: canvas element present, buffer correctly sized, zero scene
pixels; the same scene, isolated, rendered fine. Bisecting the DOM
found the culprit: the hero's `blueprint-grid` backdrop uses CSS
`mask-image`, and the WebGL canvas was a descendant. Headless
Chromium (and, historically, several real browsers) refuse to
composite masked WebGL descendants. Fix: the masked backdrop and the
canvas are now siblings. Rule (worth a sticky note on your monitor):
**WebGL canvases and CSS masks: siblings, never nested.**

**Bug 4: nodes were unclickable because they moved 3x too fast.**
Symptom: automated clicks at freshly-measured node positions kept
missing -- the nodes had moved on. The temptation is "automation is
flaky"; the truth was better design: at 0.16 rad/s a human ALSO
cannot land a click on a 16px target moving 40px/s. Slowing to 0.07
rad/s (90-second orbits) fixed both the humans and the test. Lesson:
**when a test cannot hit your UI, consider that your users cannot
either.** And the meta-lesson of the whole saga: each of these four
bugs passed typecheck, passed lint, passed build. **The gates catch
broken code; only runtime verification catches broken pixels.**

---

# PART 7 -- THE TRANSFERABLE MODELS (use these on every future project)

**Model 1 -- The optional layer.** Anything expensive (3D, WebGL,
heavy libraries) goes in a `features/<name>/` folder behind a
boundary component that decides, at runtime, whether to run it or
show a static fallback. The rest of the site NEVER imports from
inside the folder except through the boundary. Deleting the folder
must be a valid operation. This is what "the 3D supports the site,
not replaces it" (s7) means architecturally.

**Model 2 -- One config file per visual system.** Every number of the
3D scene lives in `config.ts`. Your future dashboards, maps, editors:
same pattern. The day something "feels wrong," you are one file away
from the fix instead of one refactor away.

**Model 3 -- The platform-first motion stack.** Before reaching for an
animation library, split the problem: is it RENDER motion (frame
loop) or DOM motion (IO + CSS)? The platform answers cover 80% of
restrained professional needs at zero KB. Add a library when you can
name the requirement it serves.

**Model 4 -- The four-motion budget.** Write down every animation you
ship, in a table. If the list is longer than your content justifies,
cut. The spec's "use animation with purpose" is only enforceable as a
literal budget. (This site: 4 motions. That IS the design.)

**Model 5 -- Measure, then trust.** fov verified by pixel offset; CLS
verified by height before/after; clickability verified by pixel-chase
clicks; fallback verified by sabotaging WebGL. Every claim in the
verification report maps to a measurement. Inherit this habit:
**claims about rendering are worthless without a pixel-level test.**

---

# PART 8 -- HANDS-ON LAB (~25 minutes, all reversible)

**Lab 1 -- Feel the config (5 min).** Open
`features/intelligence-core/config.ts`, set `nucleus.rotationSpeed`
to `0.6`. `npm run dev`, reload: the lattice spins like a fan. Set it
back to `0.12`. You just re-tuned the whole scene's temperament from
one file -- the point of Model 2.

**Lab 2 -- The fallback path, on purpose (5 min).** In DevTools:
Rendering tab -> Emulate CSS media feature `prefers-reduced-motion:
reduce`. Reload: the canvas is gone, the SVG instrument sits there,
identical layout. Now DevTools -> Sensors -> or temporarily set
`hasWebGL()` in `index.tsx` to `return false`: same mark. You have
now SEEN both failure modes render correctly -- the thing the spec
spends all of s28 demanding.

**Lab 3 -- The pause (5 min).** Scroll to the footer. DevTools ->
Performance -> record 3 seconds -> the rAF activity is flat: the
IntersectionObserver switched the frameloop to "never". GPU at true
idle while you read. Scroll up: frames resume.

**Lab 4 -- Break the mask rule (5 min).** In `app/page.tsx`, move the
`<div className="blueprint-grid ...">` so that it WRAPS the canvas
container (parent, not sibling). Reload in headless Chromium or a
machine with older GPU drivers: the scene vanishes. Revert. You have
now personally reproduced Bug 3 -- you will recognize it forever.

**Lab 5 -- Node -> case study (5 min).** On the homepage, find a blue
octahedron in orbit, hover (it grows), click: the case study opens in
a new tab. The URL is `/work/<slug>` -- built from the registry, no
scene code knows any project name. Add `featured: true` logic
someday and watch new content become a new node with zero edits.

---

# PART 9 -- MASTERY CHECKPOINT

Answer in your own words before approving the phase:

1. The spec forbids "generic spinning globe or generic AI brain."
   What is the core's visual concept instead, and which three ideas
   does it encode?
2. Which two packages did Phase 4 install, and what did it explicitly
   decline (name three declines and their reasons)?
3. What does `orbitPosition()` centralize, and who are its three
   consumers? What bug class does that centralization kill?
4. The camera guard in `onCreated` -- what breaks without it, and how
   was the bug actually DISCOVERED (the technique, not the fix)?
5. The scene's fallback decision order, in the exact order the code
   checks: which condition wins first, and why is the WebGL probe
   followed by `loseContext()`?
6. Why must a WebGL canvas and a CSS-masked element be siblings?
7. What are the site's four motions? Which spec rule does the hero's
   non-animation enforce?
8. What does `setFrameloop("never")` buy, and what triggers it?
9. Mobile tier: what exactly is dropped, and what stays?
10. A node click opens `/work/<slug>`. Where did that slug come from,
    and what did the scene never have to know?

Practical mini-task (10 min): add a third ring to the scene -- in
`config.ts` only. The `rings` array takes a third entry
(`{ radius: 2.2, tilt: 0.9, speed: 0.03 }`), and... that is the
entire task: the Rings component maps the array. If it renders
(verify the orbit numbers stay inside the frustum!), you have
understood config-driven scenes. If you ALSO catch that radius 2.2
exceeds the ~2.0 visible half-width and choose 1.15 inside the other
rings instead -- you have understood frustums, and you are ready for
Phase 5.

---

# APPENDIX -- WHAT PHASE 4 DID NOT BUILD (honesty section)

| Not built | Why |
|---|---|
| OrbitControls (drag/zoom the scene) | The spec's interactions are "controlled": pointer tilt + node select. Camera grabbing fights page scroll and reads as a toy. |
| Loading GSAP/Motion | No requirement on this site needs them (Part 1.5). Revisit per-requirement later. |
| Click-to-focus camera flights | Cinematic camera moves are the classic "premium 3D" trap: they delay navigation, which s27 explicitly bans. |
| 3D on mobile | Mobile tier shows the scene, simplified; a full 3D hero on phones costs battery for decoration. The spec's "do not sacrifice performance" (s28) wins. |
| Bloom/glow postprocessing | The unlit-material approach carries the premium dark look at a fraction of GPU cost, and glow-everywhere is the template fingerprint. |

Every line of this table is a decision to keep the site's soul --
engineered restraint -- instead of a demo-reel flourish. That
restraint is precisely what makes the portfolio read as senior work.
