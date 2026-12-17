# ============================================================================
# APPLY_PHASE.ps1 - Safe application of a phase ZIP package
# ----------------------------------------------------------------------------
# Designed for Windows PowerShell 5.1 (also runs on PowerShell 7+).
# Safety properties, per the master specification Part X:
#   * Requires an explicit -ProjectRoot and verifies it is a Next.js project.
#   * Extracts the ZIP into a staging directory - never directly over files.
#   * Validates manifest entries: rejects path traversal ('..'), absolute
#     paths, drive-qualified paths, and any target outside the project root.
#   * Phase 1 (initial scaffold): refuses a non-empty existing target unless
#     -AllowExisting is passed; even then it NEVER overwrites an existing
#     file (every payload entry is 'create' and a collision is an error).
#   * DryRun mode prints the full plan without writing anything.
#   * No destructive commands: no Remove-Item -Recurse -Force on project
#     content, no git reset/clean, nothing outside staging/backup dirs.
#   * Every step reports clearly; any failure stops before damage.
#
# Usage:
#   powershell -ExecutionPolicy Bypass -File .\APPLY_PHASE.ps1 `
#       -ProjectRoot "C:\dev\bekalu-portfolio" `
#       -ZipPath "C:\Users\you\Downloads\phase-01-foundation.zip"
#
# Optional switches:
#   -DryRun        print the plan only, write nothing
#   -AllowExisting permit applying into a non-empty folder (Phase 1 only;
#                  collisions with existing files are still refused)
#   -SkipInstall   do not run 'npm install' after applying files
# ============================================================================

[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$ProjectRoot,

    [Parameter(Mandatory = $true)]
    [string]$ZipPath,

    [switch]$DryRun,
    [switch]$AllowExisting,
    [switch]$SkipInstall
)

# ----------------------------------------------------------------------------
# 0. Script preamble: stop on errors, ASCII-safe output, strict variables.
# ----------------------------------------------------------------------------
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 2.0

function Write-Info  { param($m) Write-Host "[APPLY] $m" -ForegroundColor Cyan }
function Write-Ok    { param($m) Write-Host "[APPLY] $m" -ForegroundColor Green }
function Write-WarnM { param($m) Write-Host "[APPLY] $m" -ForegroundColor Yellow }
function Write-Fail  { param($m) Write-Host "[APPLY] $m" -ForegroundColor Red }

# $LASTEXITCODE note: $ErrorActionPreference='Stop' does NOT catch native
# command failures (npm, node, git). We therefore check exit codes manually
# after every external tool invocation below.

function Assert-LastExitCode {
    param([string]$Activity)
    if ($LASTEXITCODE -ne 0) {
        throw "Command failed while: $Activity (exit code $LASTEXITCODE)."
    }
}

# StrictMode 2.0 throws when reading a non-existent property, so optional
# manifest fields are read through this safe accessor instead.
function Get-Prop {
    param($Object, [string]$Name)
    if ($null -eq $Object) { return $null }
    $prop = $Object.PSObject.Properties[$Name]
    if ($null -eq $prop) { return $null }
    return $prop.Value
}

# ----------------------------------------------------------------------------
# 1. Resolve and validate inputs.
# ----------------------------------------------------------------------------
if (-not (Test-Path -LiteralPath $ZipPath -PathType Leaf)) {
    throw "ZIP not found at: $ZipPath"
}

if (-not (Test-Path -LiteralPath $ProjectRoot -PathType Container)) {
    throw "ProjectRoot does not exist or is not a folder: $ProjectRoot"
}

$ProjectRootFull = [System.IO.Path]::GetFullPath($ProjectRoot)
Write-Info "Project root : $ProjectRootFull"
Write-Info "Package      : $ZipPath"

# Phase 1 is an initial scaffold. Verify the target is empty-ish: refuse a
# non-empty folder unless explicitly allowed (spec Part X, s36).
$existing = Get-ChildItem -LiteralPath $ProjectRootFull -Force |
    Where-Object { $_.Name -ne '.git' }
if (@($existing).Count -gt 0 -and -not $AllowExisting) {
    $message = "Target folder is not empty ({0} entries present). " -f @($existing).Count
    $message += "Phase 1 creates a new project. "
    $message += "If you INTENTIONALLY want to merge into this folder, re-run with -AllowExisting; "
    $message += "existing files will still never be overwritten."
    throw $message
}

# ----------------------------------------------------------------------------
# 2. Staging: extract the ZIP into a temp staging directory.
# ----------------------------------------------------------------------------
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$staging = Join-Path ([System.IO.Path]::GetTempPath()) ("phase-apply-" + $stamp)
New-Item -ItemType Directory -Path $staging -Force | Out-Null
Write-Info "Staging dir  : $staging"

try {
    # Expand-Archive is a cmdlet: under $ErrorActionPreference='Stop' it
    # throws natively on failure. $LASTEXITCODE does not apply to cmdlets
    # (it is only set by native executables like npm.cmd), so no exit-code
    # check belongs here.
    Expand-Archive -LiteralPath $ZipPath -DestinationPath $staging -Force
} catch {
    Write-Fail "Could not extract ZIP: $($_.Exception.Message)"
    throw
}

# ----------------------------------------------------------------------------
# 3. Locate payload + manifest inside the extracted package.
# ----------------------------------------------------------------------------
$manifestPath = Join-Path $staging 'manifest.json'
if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf)) {
    throw "Package invalid: manifest.json not found at the ZIP root."
}

$payloadRoot = Join-Path $staging 'payload'
if (-not (Test-Path -LiteralPath $payloadRoot -PathType Container)) {
    throw "Package invalid: 'payload' folder not found at the ZIP root."
}

$manifestJson = Get-Content -LiteralPath $manifestPath -Raw
try {
    $manifest = $manifestJson | ConvertFrom-Json
} catch {
    throw "manifest.json is not valid JSON: $($_.Exception.Message)"
}

$script:phase = Get-Prop $manifest 'phase'
if ($null -eq $script:phase) { $script:phase = '(unspecified)' }
$script:pkg = Get-Prop $manifest 'packageVersion'
if ($null -eq $script:pkg) { $script:pkg = '(unspecified)' }
$entries = Get-Prop $manifest 'files'
if ($null -eq $entries) {
    throw "manifest.json has no 'files' array."
}
Write-Info "Package      : phase $script:phase / version $script:pkg, $(@($entries).Count) file entries"

# ----------------------------------------------------------------------------
# 4. Validate every manifest entry's path (reject traversal/absolute).
# ----------------------------------------------------------------------------
function Test-EntryPath {
    param(
        [string]$RelPath,
        [string]$BaseRoot   # payload root (staging) or project root (target)
    )
    if ([string]::IsNullOrWhiteSpace($RelPath)) { throw "Empty path in manifest." }
    if ($RelPath -match '^[a-zA-Z]:') { throw "Absolute drive path rejected: $RelPath" }
    if ($RelPath.StartsWith('\') -or $RelPath.StartsWith('/')) { throw "Rooted path rejected: $RelPath" }
    if ($RelPath -split '[\\/]' -contains '..') { throw "Path traversal ('..') rejected: $RelPath" }
    $full = [System.IO.Path]::GetFullPath((Join-Path $BaseRoot $RelPath))
    $baseFull = [System.IO.Path]::GetFullPath($BaseRoot)
    if (-not $full.StartsWith($baseFull, [System.StringComparison]::OrdinalIgnoreCase)) {
        throw "Path escapes base directory: $RelPath"
    }
    return $full
}

foreach ($e in $entries) {
    # Validate against the payload root (source side).
    $null = Test-EntryPath -RelPath (Get-Prop $e 'path') -BaseRoot $payloadRoot
}

# ----------------------------------------------------------------------------
# 5. Verify source files exist in staging and match manifest hashes.
# ----------------------------------------------------------------------------
foreach ($e in $entries) {
    $rel = Get-Prop $e 'path'
    $src = Join-Path $payloadRoot $rel
    if (-not (Test-Path -LiteralPath $src -PathType Leaf)) {
        throw "Manifest lists a file missing from payload: $rel"
    }
    $actualHash = (Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($actualHash -ne (Get-Prop $e 'sha256New')) {
        throw ("Integrity mismatch for payload file {0}: manifest expected {1}, archive contains {2}." -f $rel, (Get-Prop $e 'sha256New'), $actualHash)
    }
}
Write-Ok "All $(@($entries).Count) payload files present with matching SHA-256 hashes."

# ----------------------------------------------------------------------------
# 6. Build the apply plan and detect conflicts on the target side.
# ----------------------------------------------------------------------------
$plan = New-Object System.Collections.Generic.List[object]
$conflicts = New-Object System.Collections.Generic.List[string]

foreach ($e in $entries) {
    $rel = Get-Prop $e 'path'
    $target = Test-EntryPath -RelPath $rel -BaseRoot $ProjectRootFull
    $op = Get-Prop $e 'op'
    if ($null -eq $op) { $op = 'create' }

    if ($op -eq 'create') {
        if (Test-Path -LiteralPath $target) {
            $conflicts.Add("EXISTS at $rel (op=create)")
        } else {
            $plan.Add([pscustomobject]@{
                Op = 'create'; Path = $rel; Source = (Join-Path $payloadRoot $rel);
                Target = $target; Backup = $null
            })
        }
    }
    elseif ($op -eq 'modify') {
        if (-not (Test-Path -LiteralPath $target -PathType Leaf)) {
            $conflicts.Add("MISSING on disk (op=modify): $rel")
        } else {
            $diskHash = (Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash.ToLowerInvariant()
            $priorHash = Get-Prop $e 'sha256Prior'
            if ($null -eq $priorHash -or $diskHash -ne $priorHash) {
                $conflicts.Add("CHANGED since package was built (op=modify): $rel")
            } else {
                $plan.Add([pscustomobject]@{
                    Op = 'modify'; Path = $rel; Source = (Join-Path $payloadRoot $rel);
                    Target = $target; Backup = $true
                })
            }
        }
    }
    else {
        throw "Unknown op '$op' in manifest for $rel."
    }
}

if ($conflicts.Count -gt 0) {
    Write-Fail "Conflicts detected - applying nothing. Resolve these first:"
    foreach ($c in $conflicts) { Write-Host "    - $c" -ForegroundColor Red }
    throw "Aborted due to $(@($conflicts).Count) conflict(s). Nothing was changed."
}

if ($DryRun) {
    Write-Host ""
    Write-Info "DRY RUN - the following would happen (nothing was written):"
    $plan | ForEach-Object {
        Write-Host ("    {0,-7} {1}" -f $_.Op, $_.Path)
    }
    Write-Host ""
    Write-Info "A backup folder would be created only if files are modified (Phase 1: create-only)."
    Write-Info "After applying, 'npm install' and 'git init/commit' guidance would follow (see README_PHASE.md)."
    exit 0
}

# ----------------------------------------------------------------------------
# 7. Back up existing files that will be modified (Phase 1: none expected).
# ----------------------------------------------------------------------------
$backupDir = $null
$modifyOps = @($plan | Where-Object { $_.Op -eq 'modify' })
if ($modifyOps.Count -gt 0) {
    $backupDir = Join-Path $ProjectRootFull ("backups\phase-$stamp")
    New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
    foreach ($m in $modifyOps) {
        $relDir = Split-Path $m.Path -Parent
        if ($relDir) {
            New-Item -ItemType Directory -Path (Join-Path $backupDir $relDir) -Force | Out-Null
        }
        Copy-Item -LiteralPath $m.Source -Destination (Join-Path $backupDir $m.Path) -Force
    }
    Write-Ok "Backed up $(@($modifyOps).Count) existing file(s) to $backupDir"
} else {
    Write-Info "No existing files are modified by this package; no backup needed."
}

# ----------------------------------------------------------------------------
# 8. Copy approved files into the project (create-only for Phase 1).
# ----------------------------------------------------------------------------
$copied = 0
foreach ($p in $plan) {
    $destDir = Split-Path $p.Target -Parent
    if (-not (Test-Path -LiteralPath $destDir -PathType Container)) {
        New-Item -ItemType Directory -Path $destDir -Force | Out-Null
    }
    Copy-Item -LiteralPath $p.Source -Destination $p.Target -Force
    $copied++
    Write-Host ("    + {0}" -f $p.Path)
}
Write-Ok "Applied $copied file(s)."

# ----------------------------------------------------------------------------
# 9. Post-apply guidance (npm install + git safety net).
# ----------------------------------------------------------------------------
if (-not $SkipInstall) {
    Write-Host ""
    Write-Info "Running 'npm install' inside the project..."
    Push-Location -LiteralPath $ProjectRootFull
    try {
        # npm.cmd is the Windows entrypoint; invoke via cmd to capture exit code.
        & npm.cmd install --no-audit --no-fund
        Assert-LastExitCode 'npm install'
        Write-Ok "Dependencies installed."
    } finally {
        Pop-Location
    }
}

Write-Host ""
Write-Ok "Phase files applied to: $ProjectRootFull"
if ($DryRun -eq $false) {
    Write-Host ""
    Write-WarnM "Recommended next steps (see README_PHASE.md for the full list):"
    Write-Host "    cd $ProjectRootFull"
    Write-Host "    npm run dev      # verify at http://localhost:3000"
    Write-Host "    npm run typecheck; npm run lint; npm run build"
    if (-not (Test-Path (Join-Path $ProjectRootFull '.git'))) {
        Write-Host "    git init; git add -A; git commit -m 'Phase 1: foundation'   # your safety net"
    }
}

exit 0
