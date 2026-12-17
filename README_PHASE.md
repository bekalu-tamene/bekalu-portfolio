# PHASE 1 -- FOUNDATION AND PROJECT INITIALIZATION
## README_PHASE.md -- Application instructions and explanation

**Package:** `phase-01-foundation.zip` - **Package version:** 1.0.0 - **Date:** 2026-12-16

---

## What this package is

This is the **initial project scaffold** (the Phase 1 special case, spec
Part X s36). It contains a complete, verified Next.js 16 foundation:
strict TypeScript, Tailwind v4 with the full design-token system, ESLint
(flat config), self-hosted fonts, root layout, home route, README, and
Phase 1 teaching documentation.

**You do not have a project folder yet? Then this is exactly for you.**
All 14 payload files are `create` operations -- this package **modifies
nothing** because there is nothing to modify yet. It can only refuse, never
destroy.

## Package contents

```
phase-01-foundation.zip
|-- payload/                <- 14 project files at their real relative paths
|   |-- .gitignore
|   |-- AGENTS.md           (Next.js tooling-managed; see README section 7)
|   |-- README.md
|   |-- app/globals.css    (design tokens)
|   |-- app/layout.tsx
|   |-- app/page.tsx
|   |-- docs/PHASE-01-LEARNING.md
|   |-- eslint.config.mjs
|   |-- lib/tokens.css.md
|   |-- next.config.ts
|   |-- package.json
|   |-- package-lock.json   (exact dependency tree for reproducible installs)
|   |-- postcss.config.mjs
|   `-- tsconfig.json
|-- manifest.json           (file list, ops, SHA-256 hashes)
|-- APPLY_PHASE.ps1         (safe application script)
|-- ROLLBACK_PHASE.ps1      (revert script)
|-- README_PHASE.md         (this file)
|-- CHANGELOG.md            (what changed and why)
`-- VERIFICATION_REPORT.md  (tests executed vs. owner-verified)
```

## The exact application workflow (PowerShell 5.1)

> Substitute your real paths. Everything below uses PowerShell variables so
> there are no ambiguous fragments. Adjust `$zip` to wherever you actually
> saved the download.

### Step 0 -- Prerequisites check

```powershell
node -v        # expect: v20.9.0 or higher (v22.x or v24.x recommended)
npm -v         # any 10.x/11.x that shipped with your Node
git --version  # expect: git version 2.x
$PSVersionTable.PSVersion   # 5.1.x is the default; 7.x also fine
```

If Node is missing or older than 20.9.0, install the current LTS from
https://nodejs.org (accept defaults), close and reopen PowerShell, and
re-check.

### Step 1 -- Set variables

```powershell
$zip  = "$env:USERPROFILE\Downloads\phase-01-foundation.zip"
$root = "C:\dev\bekalu-portfolio"     # <- your intended project location
```

The parent of `$root` (e.g. `C:\dev`) must exist; create it if needed:

```powershell
New-Item -ItemType Directory -Force -Path (Split-Path $root -Parent) | Out-Null
```

### Step 2 -- Create the empty project directory

```powershell
New-Item -ItemType Directory -Path $root | Out-Null
```

### Step 3 -- Un-block the scripts (if Windows flagged them)

Files downloaded from the internet get a "mark of the web". Clear it for the
two scripts only, so they run with your normal policy:

```powershell
Expand-Archive -LiteralPath $zip -DestinationPath "$env:TEMP\phase-01-extract" -Force
Unblock-File "$env:TEMP\phase-01-extract\APPLY_PHASE.ps1"
Unblock-File "$env:TEMP\phase-01-extract\ROLLBACK_PHASE.ps1"
```

### Step 4 -- Dry run first (writes nothing)

```powershell
Set-Location "$env:TEMP\phase-01-extract"
powershell -ExecutionPolicy Bypass -File .\APPLY_PHASE.ps1 -ProjectRoot $root -ZipPath $zip -DryRun
```

You will see the exact file plan (14 creates). **Nothing is written to the
project folder.**

### Step 5 -- Apply for real

```powershell
powershell -ExecutionPolicy Bypass -File .\APPLY_PHASE.ps1 -ProjectRoot $root -ZipPath $zip
```

The script: verifies the target folder, stages the ZIP, validates every
path and hash against the manifest, refuses any collision with existing
files, copies the 14 files, then runs `npm install` for you (network
required, ~1-2 minutes). It never deletes anything.

### Step 6 -- Initialize Git (your safety net)

```powershell
Set-Location -LiteralPath $root
git init -b main
git add -A
git commit -m "Phase 1: foundation"
git log --oneline     # expect one commit
git status            # expect: nothing to commit, working tree clean
```

### Step 7 -- Verify (the Phase 1 completion gate)

```powershell
npm run dev        # -> open http://localhost:3000 (Ctrl+C to stop)
npm run typecheck  # expect: no output, exit 0
npm run lint       # expect: no output, exit 0
npm run build      # expect: "Compiled successfully", route "/" marked (Static)
npm run start      # optional: production server at :3000
```

In the browser you should see: dark navy page, gold "AI ENGINEER"
kicker, "BEKALU TAMENE" in Space Grotesk, three specialization chips, gold
"Explore my work" + outlined "Contact me" buttons. The two buttons
intentionally lead to routes that do not exist yet (Next's default 404) --
that is expected at Phase 1, not a defect.

### If something goes wrong -- rollback

Because every file is `create` + hash-checked:

```powershell
Set-Location "$env:TEMP\phase-01-extract"
powershell -ExecutionPolicy Bypass -File .\ROLLBACK_PHASE.ps1 -ProjectRoot $root -ZipPath $zip -DryRun   # preview
powershell -ExecutionPolicy Bypass -File .\ROLLBACK_PHASE.ps1 -ProjectRoot $root -ZipPath $zip           # remove the 14 files
Remove-Item -LiteralPath $root -Force          # then delete the now-empty folder
```

(The last line is safe **only after** ROLLBACK confirms the folder is empty
-- and it is your folder, your call. ROLLBACK itself never deletes anything
you edited after applying.)

## FAQ

**Q: Windows Firewall prompt during `npm run dev`?** Allow on private
networks -- the dev server binds a local port; that's normal.

**Q: `npm install` fails on fonts?** See README "Fonts offline fallback"
(`NEXT_FONT_GOOGLE_MOCKED_RESPONSES`) -- and tell me; Phase 4+ depends on
knowing this.

**Q: Execution policy errors?** The exact commands above use
`-ExecutionPolicy Bypass -File` per-invocation, so your machine's global
policy is never touched.

## What comes next (after your approval)

Phase 2 -- Content Engine and Publishing System: MDX pipeline, Zod schemas,
content registry, dynamic routes, `npm run new:project` / `new:article`
scaffolders. Nothing else from this package will change without a new,
hash-checked incremental ZIP.
