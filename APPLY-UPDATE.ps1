# ============================================================================
#  APPLY-UPDATE.ps1  --  finishes the site update after you extracted the zip.
#
#  Run it ONCE from the project folder, right after extracting the zip:
#
#      PS C:\dev\bekalu-portfolio> powershell -NoProfile -ExecutionPolicy Bypass -File .\APPLY-UPDATE.ps1
#
#  It does, in order:
#    1. moves files from the PREVIOUS site version into a dated backup folder
#       (they would break the build otherwise), removes old caches, and sends
#       the OLD "phase-*" backups left by earlier tools to the Recycle Bin;
#    2. installs what the site needs (npm install);
#    3. checks every content file and the code (npm run check);
#    4. makes the production build (npm run build).
#
#  Nothing of yours is lost: old source files land under backups\<date>-before-v2\
#  and old "phase-*" backups go to the Windows Recycle Bin (restorable there).
#  Only generated output (.next, caches, synced pictures) is deleted; it is
#  rebuilt automatically.
#  Works with Windows PowerShell 5.1 and PowerShell 7. ASCII only.
# ============================================================================

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -LiteralPath $root
$rootName = Split-Path -Leaf $root

function Say($text) { Write-Host ""; Write-Host $text -ForegroundColor Cyan }
function Ok($text)  { Write-Host ("  OK   " + $text) -ForegroundColor Green }
function Info($text) { Write-Host ("  " + $text) -ForegroundColor Gray }

Say "Portfolio update - finishing step"
Write-Host ("  Folder: " + $root)
Write-Host ""
Write-Host "  If the site is running in another window (START-SITE.bat or 'npm run dev'),"
Write-Host "  close that window now, then come back here."
$answer = Read-Host "  Press Enter to continue (or type q to quit)"
if ($answer -eq "q" -or $answer -eq "Q") { Say "Stopped. Nothing was changed."; exit 0 }

if (-not (Test-Path -LiteralPath (Join-Path $root "package.json"))) {
    Write-Host ""
    Write-Host "  X package.json was not found in this folder." -ForegroundColor Red
    Write-Host "    Extract the zip INTO the project folder first (see the email/guide), then run this again."
    exit 1
}
# This script ships inside the release zip. The folder must already hold THAT
# release (its package.json comes with the zip): any other version means the zip
# was not extracted here, or only partly.
$release = "2.2.1"
$pkg = Get-Content -LiteralPath (Join-Path $root "package.json") -Raw | ConvertFrom-Json
if ($pkg.version -ne $release) {
    Write-Host ""
    Write-Host ("  X This folder holds a different site version (package version " + $pkg.version + "); this script finishes " + $release + ".") -ForegroundColor Red
    Write-Host "    The new files were not extracted here yet. Run this first:"
    Write-Host ""
    Write-Host ('      Expand-Archive -LiteralPath ".\bekalu-portfolio-v2.2.1.zip" -DestinationPath "." -Force') -ForegroundColor White
    Write-Host ""
    Write-Host "    (use the name of the zip you downloaded), then run this script again."
    Write-Host "    Nothing was changed."
    exit 1
}
# Files that only a complete extraction brings. If one is missing, the zip was
# extracted only partly, and a build would silently publish the old site.
$mustHave = @(
    "public\google12bb92f320c9a711.html",
    "public\images\portrait-cutout.png",
    "public\videos\atlas.mp4",
    "public\videos\opsmesh.mp4",
    "public\videos\marketpulse-ai.mp4",
    "components\projects\demo-video.tsx",
    "public\videos\uat-prep-pro.mp4",
    "public\videos\uat-prep-pro-poster.jpg",
    "UPDATE-AND-PUSH.ps1"
)
foreach ($rel in $mustHave) {
    if (-not (Test-Path -LiteralPath (Join-Path $root $rel))) {
        Write-Host ""
        Write-Host ("  X A file of the new release is missing: " + $rel) -ForegroundColor Red
        Write-Host "    The zip was not extracted completely into this folder. Extract it again,"
        Write-Host "    then run this script again. Nothing was changed."
        exit 1
    }
}

# ---- 1. move obsolete files out of the way -----------------------------------
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backup = Join-Path $root ("backups\" + $stamp + "-before-v2")
$stale = @(
    "app\fonts\fonts.css",
    "app\loading.tsx",
    "components\journal\article-row.tsx",
    "components\layout\active-nav.tsx",
    "components\projects\project-row.tsx",
    "components\projects\title-block.tsx",
    "components\ui\aurora.tsx",
    "components\ui\back-to-top.tsx",
    "components\ui\copy-email.tsx",
    "components\ui\kinetic-word.tsx",
    "components\ui\spotlight.tsx",
    "components\ui\tag.tsx",
    "components\home\name-marquee.tsx",
    "components\ui\section-header.tsx",
    "content\journal\audit-trails-for-agents",
    "content\journal\evidence-problem-in-llm-applications",
    "content\journal\seasonal-baselines",
    # journal notes retired since v2.0.4 (the release ships two; these keep
    # coming back when a zip is extracted over an older folder)
    "content\journal\an-approval-id-is-not-a-send",
    "content\journal\making-sent-honest",
    "content\journal\numbers-from-code-wording-from-the-model",
    "content\journal\record-the-model-run-evals-for-free",
    "content\journal\ten-phases-in-five-days-a-browser-agent",
    "content\journal\the-critic-is-the-most-important-component",
    "content\journal\why-the-deterministic-analyst-ships-by-default",
    "content\journal\agents-will-be-tricked\gallery\rule-of-two.webp",
    "content\journal\citation-is-not-proof\gallery\ladder.webp",
    "content\projects\opsmesh\gallery\activity.webp",
    "content\projects\opsmesh\gallery\approvals.webp",
    "content\projects\opsmesh\gallery\runs.webp",
    "docs\CONTENT.md",
    "docs\PHASE-01-LEARNING.md",
    "docs\PHASE-02-LEARNING.md",
    "docs\PHASE-03-LEARNING.md",
    "docs\PHASE-05-06-LEARNING.md",
    "docs\PLACEHOLDERS.md",
    "APPLY_PHASE.ps1",
    "ROLLBACK_PHASE.ps1",
    "README_PHASE.md",
    "CHANGELOG.md",
    "VERIFICATION_REPORT.md",
    "manifest.json",
    "lib\tokens.css.md",
    "public\fonts\Inter-100-900-latin.woff2",
    "public\fonts\SpaceGrotesk-300-700-latin.woff2",
    "public\fonts\JetBrainsMono-100-800-latin.woff2",
    "public\icons\og.svg",
    "public\icons\og\legacy-portal-automator.png",
    "public\images\atlas.svg",
    "public\images\marketpulse-ai.svg",
    "public\images\opsmesh.svg",
    "public\images\profile.svg",
    "public\images\uat-prep-pro.svg",
    "public\.gitkeep"
)

# Generated output: rebuilt automatically by the site, so simply removed.
$generated = @(
    ".next",
    "cache",
    "AGENTS.md",
    "tsconfig.tsbuildinfo",
    "next-env.d.ts",
    "public\images\projects",
    "public\images\journal"
)
Say ("1. Moving files from the previous version into backups\" + $stamp + "-before-v2")
$moved = 0
foreach ($rel in $stale) {
    $from = Join-Path $root $rel
    if (Test-Path -LiteralPath $from) {
        $to = Join-Path $backup $rel
        $toDir = Split-Path -Parent $to
        if (-not (Test-Path -LiteralPath $toDir)) { New-Item -ItemType Directory -Force -Path $toDir | Out-Null }
        try {
            Move-Item -LiteralPath $from -Destination $to -Force
            $moved++
            Info ("moved  " + $rel)
        } catch {
            Write-Host ("  X could not move " + $rel + ": " + $_.Exception.Message) -ForegroundColor Yellow
            Write-Host "    Close any program using it (editor, dev server) and run this again." -ForegroundColor Yellow
            exit 1
        }
    }
}
# empty leftover content folders are ignored by the site; tidy them away
foreach ($pair in @(@("projects", "project.mdx"), @("journal", "article.mdx"))) {
    $contentDir = Join-Path $root ("content\" + $pair[0])
    if (Test-Path -LiteralPath $contentDir) {
        foreach ($sub in Get-ChildItem -LiteralPath $contentDir -Directory) {
            $hasFile = Test-Path -LiteralPath (Join-Path $sub.FullName $pair[1])
            $hasAnything = $null -ne (Get-ChildItem -LiteralPath $sub.FullName -Recurse -Force | Select-Object -First 1)
            if (-not $hasFile -and -not $hasAnything) {
                Remove-Item -LiteralPath $sub.FullName -Recurse -Force
                Info ("removed empty content folder  " + $pair[0] + "\" + $sub.Name)
            }
        }
    }
}
# generated output (caches, build folder, synced pictures): delete, it comes back by itself
$removed = 0
foreach ($rel in $generated) {
    $full = Join-Path $root $rel
    if (Test-Path -LiteralPath $full) {
        try {
            Remove-Item -LiteralPath $full -Recurse -Force
            $removed++
            Info ("removed generated  " + $rel)
        } catch {
            Write-Host ("  ! Could not remove " + $rel + ": " + $_.Exception.Message) -ForegroundColor Yellow
            Write-Host "    Close any program using it (editor, dev server) and run this again." -ForegroundColor Yellow
            exit 1
        }
    }
}
if ($removed -eq 0) { Info "no old build output to remove" } else { Ok ($removed.ToString() + " generated item(s) removed (they are rebuilt automatically)") }

# remove now-empty folders left behind
foreach ($dir in @("app\fonts", "components\journal", "docs")) {
    $full = Join-Path $root $dir
    if ((Test-Path -LiteralPath $full) -and -not (Get-ChildItem -LiteralPath $full -Recurse -File | Select-Object -First 1)) {
        Remove-Item -LiteralPath $full -Recurse -Force
        Info ("removed empty folder  " + $dir)
    }
}
if ($moved -eq 0) { Ok "nothing to move (clean folder)" } else { Ok ($moved.ToString() + " item(s) moved to backups\" + $stamp + "-before-v2") }

# ---- old backups from earlier versions ("phase-*" folders): not needed by the site ----
$backupsRoot = Join-Path $root "backups"
if (Test-Path -LiteralPath $backupsRoot) {
    $oldOnes = @(Get-ChildItem -LiteralPath $backupsRoot -Directory -Filter "phase-*")
    if ($oldOnes.Count -gt 0) {
        Say ("Old backups from earlier versions: " + $oldOnes.Count + " folder(s) like backups\" + $oldOnes[0].Name)
        Write-Host "  The site does not need them (they are older snapshots, superseded by the backup made above)."
        $recycle = $true
        try { Add-Type -AssemblyName Microsoft.VisualBasic -ErrorAction Stop } catch { $recycle = $false }
        foreach ($dir in $oldOnes) {
            if ($recycle) {
                try {
                    [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory($dir.FullName, [Microsoft.VisualBasic.FileIO.UIOption]::OnlyErrorDialogs, [Microsoft.VisualBasic.FileIO.RecycleOption]::SendToRecycleBin)
                    Info ("recycled  backups\" + $dir.Name)
                } catch {
                    $recycle = $false
                    Write-Host ("  ! Could not recycle " + $dir.Name + ": " + $_.Exception.Message) -ForegroundColor Yellow
                }
            }
        }
        $left = @(Get-ChildItem -LiteralPath $backupsRoot -Directory -Filter "phase-*")
        if ($left.Count -eq 0) { Ok "old backups moved to the Recycle Bin (restore them from there if ever needed)" }
        else { Write-Host ("  " + $left.Count.ToString() + " old backup folder(s) remain in backups\. They are ignored by the site; you can delete them by hand.") -ForegroundColor Yellow }
    }
}

# ---- 2. dependencies --------------------------------------------------------
Say "2. Installing what the site needs (npm install) - this can take a few minutes the first time"
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "  X npm install failed. Is Node.js installed (https://nodejs.org, version 20.9 or newer)?" -ForegroundColor Red
    Write-Host "    Install it, then run this script again."
    exit 1
}
Ok "installed"

# ---- 3. checks --------------------------------------------------------------
Say "3. Checking your content and code (npm run check)"
$checkLines = @()
npm run check | Tee-Object -Variable checkLines | Out-Host
$checkOk = ($LASTEXITCODE -eq 0)
if (-not $checkOk) {
    Write-Host ""
    Write-Host "  X The check found problems (read the lines above: each names the file and the fix)." -ForegroundColor Red
    # Errors in files that are not part of the site (e.g. an old copy of the project) deserve a specific hint.
    $siteFolders = @("app", "components", "lib", "scripts", "content", "next.config.ts", "postcss.config.mjs", "package.json")
    $strange = @{}
    foreach ($line in $checkLines) {
        $text = "$line"
        $m = [regex]::Match($text, '^\s*([^\s(]+?\.(?:ts|tsx|mjs|js|mdx))(?:\(\d+,\d+\)|:\d+:\d+)')
        if ($m.Success) {
            $top = ($m.Groups[1].Value -replace '/', '\').Split('\')[0]
            if ($siteFolders -notcontains $top) { $strange[$top] = $true }
        }
    }
    if ($strange.Count -gt 0) {
        $names = @($strange.Keys | ForEach-Object { $_ }) -join ", "
        Write-Host ""
        Write-Host ("  Hint: every error is in a folder that is NOT part of the site: " + $names + ".") -ForegroundColor Yellow
        Write-Host "        The site only uses: app, components, lib, scripts, content and the config files."
        Write-Host "        Move or delete that folder (it is an old copy or backup), then run this script again."
    }
    Write-Host ""
    Write-Host "    Fix them, then run this script again or run: npm run check"
    exit 1
}
Ok "all checks passed"

# ---- 4. production build ----------------------------------------------------
Say "4. Making the production build (npm run build)"
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "  X The build failed. Read the message above - it usually names the file." -ForegroundColor Red
    exit 1
}
Ok "built"

Say "Done. The site is updated and verified."
Write-Host ""
Write-Host "  Start the preview:   npm run dev     (or double-click START-SITE.bat)"
Write-Host "  Add a project:       npm run new:project"
Write-Host "  Add an article:      npm run new:article"
Write-Host "  Guide:               docs\CONTENT-GUIDE.md"
Write-Host ""
exit 0
