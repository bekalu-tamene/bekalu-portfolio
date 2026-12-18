# PHASE 4 FINAL REPAIR -- LEARNING BY BUILDING
## The AI Systems Network scene, the incident, and the lessons

> **How to use this document.** Every code snippet below is copied
> from the actual files now on your disk (or shipped in this repair).
> Read it next to the project. This document has two halves: the
> *incident autopsy* (why Phase 4 needed three repair rounds, and the
> engineering habits that prevent a fourth) and the *scene anatomy*
> (how the 3D code you now own actually works, from zero).

---

# PART 1 -- THE INCIDENT: WHAT ACTUALLY HAPPENED

## 1.1 The chain of failures, in one table

| Round | What shipped | What was actually true |
|---|---|---|
| 1.2.0 ("ai-systems-visual") | 10 files, apply reported success | `nodes.tsx` was **written empty** on disk. Apply verifies it wrote *the payload's bytes* - an empty payload passes that check. Build broke: TS2306/TS2307. |
| 1.2.1 ("repair") | 2 files restoring exports | Exports restored; typecheck/build green again. But 2 lint warnings remained, and nothing browser-tested the scene. |
| 1.2.2 (this package) | 2 files + this lesson | Both warnings fixed, tsconfig structurally safe, navigation proven in a real browser. |

**Lesson 1 -- an apply is not a verification.** "10 files applied,
post-apply verification passed" only proves the disk matches the ZIP.
It says nothing about whether the *content* is correct. The gates
that catch content are typecheck/lint/build and, above all, the
browser. This is why the verification report in every package now
shows executed evidence, not intentions.

**Lesson 2 -- verify at the level of the failure.** A 3D scene can
pass typecheck, lint, AND build while rendering *zero pixels*. (We
measured exactly that during this repair: canvas present, WebGL
context live, 0 scene pixels. See 2.6 for the cause.) The only test
that catches it is: screenshot the canvas region, count the pixels.

## 1.2 The backups poisoning (the TS errors you saw)

This is the subtle one, and worth understanding completely.

**What you saw:**
```
backups/phase-20261218-234535/.../nodes.tsx(6,34): TS2306 ... not a module
backups/phase-20261218-234535/.../index.tsx(9,16): TS2307 Cannot find './intelligence-core'
backups/phase-20261218-234535/.../index.tsx(21,33): TS2769 No overload matches
```

**What happened:** the 1.2.1 apply backed up the *old* (broken-state)
files into `backups\phase-20261218-234535\`. Among them: an empty
`nodes.tsx` and an `index.tsx` that imports `./nodes` and
`./intelligence-core`. Then TypeScript ran with:

```json
"include": ["**/*.ts", "**/*.tsx", ...],
"exclude": ["node_modules"]
```

`**/*.tsx` means **every** .tsx file in the project - including the
backup copies. TypeScript compiled the backup `index.tsx`, found its
`nodes.tsx` empty (TS2306: no exports = "not a module"), couldn't find
`./intelligence-core` in the backup folder (it was never backed up -
TS2307), and choked on the unresolved dynamic import (TS2769).

**The tell that exposed it:** the errors pointed into
`backups\phase-20261218-234535\` - a folder that is *not application
source*. When compiler errors reference a backups/patterns/cache
folder, the configuration is pulling in non-source. Your ESLint
already knew this - `eslint.config.mjs` has ignored `backups/**`
since Phase 1. tsconfig was the unprotected gate.

**The fix (shipped):**
```json
"exclude": ["node_modules", "backups"]
```

Backups stay on disk, untouched and safe to restore from - they are
just never *compiled* again. We proved the fix the hard way: we
reproduced your exact three errors with a byte-empty `nodes.tsx` in a
backup folder, then ran typecheck with the fixed config and the
poison folder still present -> **PASS**.

**Lesson 3 -- every tool that scans the tree needs the same ignore
list.** TypeScript, ESLint, your test runner, your bundler's watch
mode, `git` (via .gitignore). When you introduce a machine-written
folder (backups, build output, caches), audit each scanner once.

## 1.3 The two lint warnings (and why they mattered)

**Warning 1: `'core' is defined but never used` (nodes.tsx:7).**
A dead import - the module positions already come from
`nodePosition()` in `./connections`. Dead imports are not just noise:
they mislead the next reader into thinking `config.ts` drives this
file. Removed.

**Warning 2: `window.location.assign()` for internal navigation
(nodes.tsx:70).** This one is a real architecture bug, not style:

- `window.location.assign` performs a **full page reload**: browser
  tears down the whole React app, re-downloads, re-hydrides. The 3D
  scene, the scroll position, everything - gone.
- `useRouter().push()` performs a **client-side transition**: Next.js
  swaps the route in the already-running app. Fast, no reload, and
  the standard the framework's lint rule enforces.

The repaired click handler:

```tsx
const router = useRouter();          // once, at component level
// ...
onClick={(event) => {
  event.stopPropagation();
  router.push(`/work/${project.slug}`);   // client-side navigation
}}
```

**And we verified the non-obvious part:** does `useRouter()` work
inside a React-Three-Fiber scene? R3F renders its children in a
separate reconciler - the question of whether Next.js's router
context reaches *through* it is legitimate. Answer, proven in the
browser: **yes.** Clicking a node module navigated to
`/work/atlas` with zero errors. Context flows through R3F's
reconciler into scene objects; you can call hooks like `useRouter`
in any component inside the Canvas tree.


## 1.4 The v1.2.2 refusal (byte anchors vs. tool-rewritten files)

When you ran the v1.2.2 apply, it REFUSED:
`CHANGED since package was built (op=modify): tsconfig.json`

That was the guard doing its job - and also the last package's design
flaw surfacing. I had anchored the tsconfig modify on the *Phase 1
shipped bytes*. But your `tsconfig.json` is a **tool-managed file**:
`next dev` had rewritten the `include` list (dev type roots), and git's
CRLF normalization had touched line endings. The bytes were legitimately
different from Phase 1 - not because you broke anything, but because
*tooling rewrote the file between applies*. A byte anchor can never
match a living file that tools rewrite.

**Two ways to handle tool-drift, and when each is right:**

1. **Allow-list the drift** (what v1.1 already did for
   `package-lock.json`): warn and proceed, overwrite with our bytes.
   Right when OUR version of the whole file is the source of truth and
   the tool's rewrite is noise (lockfiles: `npm install` regenerates
   them deterministically anyway).
2. **Semantic patch** (new `patch` op, v1.3): don't overwrite the file
   at all - locate the array by key, append the missing value, style the
   insertion like the array's own formatting, leave every other byte
   untouched. Right when the file carries BOTH our intent AND the
   tool's local state that must survive (your tsconfig: Next's dev
   type-roots must stay, our `backups` exclusion must be added).

The `patch` engine appends `"backups"` to the exclude array and proves
its own work: parses the ORIGINAL text first (refuses a commented-out
JSONC file), builds the patched text in memory, parses IT (refuses to
write anything that would not be valid JSON), writes, re-reads, parses
again, and verifies the array now contains the value. Line endings,
indentation, inline-vs-multiline array style: all inherited from YOUR
file, not mine.

**Lesson 7 -- match the anchor to the file's owner.** Ask "who writes
this file between my applies?" If only you: byte anchors are perfect.
If a tool rewrites it: either the tool's output is deterministic
(allow-list + overwrite) or it is not (semantic patch). Byte-anchoring
a tool-managed file guarantees the apply will refuse on some machines
and pass on others - the worst kind of failure: environment-dependent.

---

# PART 2 -- THE SCENE ANATOMY (the code you own, explained from zero)

## 2.1 The five files of the Intelligence Core

```
features/intelligence-core/
  index.tsx               the boundary: mount + motion probe + fallback
  intelligence-core.tsx   the R3F <Canvas>: camera, tiers, the scene
  nodes.tsx               your projects as interactive 3D modules
  connections.tsx         node positions + data paths (+ packets)
  config.ts               scene numbers (imported where needed)
```

Plus `app/page.tsx` (hero integration) and a block of CSS. The
boundary pattern is the important architecture: the *website* only
ever imports `IntelligenceCore` from `index.tsx`. Inside the folder,
files import each other. Delete the folder -> the site returns to its
pure Phase 3 state. **The 3D layer is an optional organ, not a
transplant.**

## 2.2 `index.tsx` -- never render WebGL on the server

Three problems this file solves at once:

**(a) Server rendering would crash or mismatch.** `next/dynamic`
with `ssr: false` means the Canvas chunk never loads during SSR; the
server renders the `StaticCoreMark` SVG instead.

**(b) The mount flip must be hydration-safe.** The naive pattern:

```tsx
useEffect(() => setMounted(true), [])   // BAD: setState in effect
```
triggers React's cascading-render lint rule. The v1.2.1 repair
switched to `useSyncExternalStore`:

```tsx
function subscribeToMount() { return () => {}; }      // never fires
function getMountedSnapshot() { return true; }        // client
function getServerMountedSnapshot() { return false; } // server

function useMounted() {
  return useSyncExternalStore(
    subscribeToMount, getMountedSnapshot, getServerMountedSnapshot
  );
}
```

Server render: `false` (SVG). First client render: React uses the
*server* snapshot again - still `false`, still SVG - **then** flips
to `true` in the same commit cycle React controls. No effect-setState,
no hydration mismatch, no flicker. This is the textbook use case the
API was designed for: one value that differs server/client and never
changes after.

**(c) Reduced motion is a live query, not a guess:**

```tsx
const motionEnabled = useMotionPreference();   // useSyncExternalStore over
                                               // matchMedia('(prefers-reduced-motion: reduce)')
```
It *subscribes*: toggle the OS setting while the page is open and the
scene freezes/unfreezes live. Server snapshot is `true` (motion on)
because the server cannot know - and the client corrects immediately
after hydration without a mismatch (same mechanism as (b)).

## 2.3 `nodes.tsx` -- a project module, mesh by mesh

One `ProjectNode` = one project (data from the content registry via
props; slug/title/color). Four boxes + one light:

```tsx
<group ref={group} position={[x, baseY, z]} onPointerOver onPointerOut onClick>
  <mesh>  <boxGeometry args={[0.34, 0.24, 0.3]} />      {/* the chassis */}
    <meshStandardMaterial color="#0b1728" metalness={0.78} roughness={0.3}
      emissive={color} emissiveIntensity={active ? 0.32 : 0.12} />
  </mesh>
  <mesh position={[0, 0.13, 0]}>  <boxGeometry args={[0.22, 0.035, 0.19]} />   {/* compute plate */}
    <meshStandardMaterial color="#173b61" ... emissiveIntensity={active ? 1.5 : 0.62} />
  </mesh>
  <mesh position={[0, 0.155, 0]}> <boxGeometry args={[0.055, 0.012, 0.055]} /> {/* status light */}
    <meshBasicMaterial color={color} />
  </mesh>
  <mesh position={[0, -0.135, 0]}> <boxGeometry args={[0.4, 0.018, 0.35]} /> {/* base plate */}
    <meshBasicMaterial color={color} transparent opacity={active ? 0.82 : 0.42} />
  </mesh>
  <pointLight color={color} intensity={active ? 0.8 : 0.24} distance={1.1} decay={2} />
</group>
```

Read the material choices - they are the whole "premium" look:

- `meshStandardMaterial` = **physically-based**: responds to lights,
  with `metalness`/`roughness`. The chassis at metalness 0.78 /
  roughness 0.3 reads as brushed dark metal.
- `emissive` = the material *glows its own color* - `emissiveIntensity`
  jumps on hover (0.12 -> 0.32 chassis, 0.62 -> 1.5 plate): the
  module "powers up" when you point at it, before any animation runs.
- `meshBasicMaterial` = **unlit** (pure color, ignores lights) - used
  for the status light and base glow where we want constant
  brightness. Choosing *which* kind per mesh is the material craft.
- `pointLight` per module: each project *casts its own colored light*
  onto its neighbors - the modules illuminate each other, which is
  what makes the cluster read as a *system* instead of props.

## 2.4 The animation loop -- `useFrame` and its three laws

All motion lives in one hook call per node:

```tsx
useFrame((state, delta) => {
  const object = group.current;
  if (!object) return;
  const elapsed = state.clock.elapsedTime;

  const targetScale = active ? 1.2 : 1;
  const scale = THREE.MathUtils.damp(object.scale.x, targetScale,
                                      10, Math.min(delta, 0.05));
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
```

**Law 1 -- delta-time, never per-frame constants.** `delta` = seconds
since the previous frame. `rotation.y += delta * 0.24` means "0.24
radians per *second*" on every machine: a 144Hz monitor and a 30fps
laptop rotate at the same speed. And `Math.min(delta, 0.05)` clamps
the tab-switch spike: come back after 10 seconds and the scene has
not teleported.

**Law 2 -- animate by writing three.js properties, not React state.**
`object.position.y = ...` mutates the GPU object directly. The
equivalent `setPosition(newY)` React state would re-render and
re-reconcile the whole tree at 60fps. React state is for *discrete*
things (hover on/off); the frame loop is for *continuous* things
(motion). Your scene uses exactly this split: `active` is state
(fires twice per visit), position/rotation are frame-writes (60/s,
zero re-renders).

**Law 3 -- damp, don't snap.** `THREE.MathUtils.damp(current, target,
10, delta)` eases the hover scale toward 1.2 with an exponential
curve - the module *swells* into its highlighted size rather than
popping. `(elapsed * 1.15 + index * 0.8)` inside the sine gives each
module a different phase - they bob like separate machines, not a
marching band.

And the `motionEnabled` branch is the reduced-motion contract:
positions pin to their layout, rotations reset to zero. Hover still
works (state, not motion), navigation still works. The scene becomes a
photograph, not a strobe.

## 2.5 Connections and data packets

`connections.tsx` owns `nodePosition(index)` - the single source of
where each module sits (nodes import it; no drift possible between
the mesh and its wire). The data paths are lines from the core to
each node, and packets are the "meaningful movement between central
core and project modules": small lights whose progress `p` along a
line is driven by the clock, opacity following `sin(p * PI)` so they
fade in at the core and out at the module - data *traveling*, not
blinking.

## 2.6 The canvas assembly and the mask trap

`intelligence-core.tsx` mounts the R3F `<Canvas>`: camera (fov,
position), DPR clamp, and the scene. Two hard-won facts live here:

- **Camera props need a projection-matrix guard** in R3F v9
  (`onCreated` + `updateProjectionMatrix()`), or the fov silently
  stays the framework default and every coordinate you calculated is
  wrong. Symptom to remember: things render *somewhere else than
  where the math says*.
- **The CSS-mask trap** (verified twice now, in two different
  codebases this phase): a WebGL canvas nested inside an element with
  CSS `mask-image` can render **zero pixels** - canvas alive, context
  alive, screen empty. Your hero's `blueprint-grid` class carries
  exactly such a mask. The cure: the masked backdrop must be its own
  `<div>` **sibling** of the canvas container, never an ancestor. If
  your hero ever shows an empty space where the scene should be, this
  is the first suspect; the VERIFICATION_REPORT section D carries the
  exact 5-line edit.

## 2.7 The verification habit (what "tested" must mean)

For 3D work specifically, build these checks into your routine:

1. Canvas exists? (`document.querySelector('canvas')`)
2. Scene *pixels* drawn? (screenshot the canvas box, count non-bg
   pixels - the only test that catches render-dead scenes)
3. Interaction wired? (hover -> cursor/class change; click -> URL
   change)
4. Errors? (console + pageerror listeners)
5. Fallbacks deliberate? (reduced-motion emulation, WebGL disabled)

Steps 1+2 together are what caught an empty scene twice. Step 3 is
what proved `router.push` through the R3F reconciler. None of them
require writing test files - they are 20-line Playwright scripts you
keep in the repo.

---

# PART 3 -- TRANSFERABLE LESSONS (carry these to every project)

1. **Backups are data, not source.** Every machine-written folder
   must be excluded from every scanner: tsc, eslint, git, watch mode.
   When errors point into `backups/`, it is configuration, not code.
2. **An apply is not a verification.** Hash-verified bytes of a
   broken payload are still broken. The proof stack is: apply ->
   typecheck/lint/build -> *browser* (pixels + interactions).
3. **Ship anchored changes only.** Every overwrite must prove what it
   expects to find on disk first (that is the v1.2 `replace` op's
   `sha256Current`). "I hope the file looks like this" is how 1.2.0
   happened.
4. **Navigate the framework's way.** `router.push` over
   `location.assign` in any Next.js app; the rule exists because a
   full reload destroys the running app.
5. **State for discrete, frame for continuous.** The single most
   important R3F performance habit; it is the difference between 60fps
   scenes and re-render storms.
6. **Verify at the level of the failure.** Compile checks cannot see
   pixels; pixel checks cannot see navigation; navigation checks
   cannot see fallbacks. Match the test to the risk.
