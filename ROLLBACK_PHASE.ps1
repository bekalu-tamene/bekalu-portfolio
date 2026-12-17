# ============================================================================
# ROLLBACK_PHASE.ps1 - Revert an APPLY_PHASE.ps1 application
# ----------------------------------------------------------------------------
# Designed for Windows PowerShell 5.1 (also runs on PowerShell 7+).
#
# What it can revert (Phase 1 package, create-only):
#   * Files this package CREATED  -> removed, but ONLY if their current
#     SHA-256 still matches what the package wrote (your later edits are
#     never destroyed by a rollback).
#   * Files this package MODIFIED -> restored from the timestamped backup.
#
# What it never does:
#   * No Remove-Item -Recurse -Force on project content.
#   * No git reset / git clean / any destructive Git command.
#   * It removes only the exact files recorded in manifest.json, and only
#     when they are provably ours (hash check) or unmodified by you.
#
# Usage:
#   powershell -ExecutionPolicy Bypass -File .\ROLLBACK_PHASE.ps1 `
#       -ProjectRoot "C:\dev\bekalu-portfolio" `
#       -ZipPath     "C:\Users\you\Downloads\phase-01-foundation.zip" `
#       -BackupDir   "C:\dev\bekalu-portfolio\backups\phase-20260101-120000"
#
#   -BackupDir is REQUIRED if the package modified existing files.
#   Phase 1 is create-only, so a backup folder typically does not exist.
#
#   -DryRun prints the rollback plan without changing anything.
# ============================================================================

[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$ProjectRoot,

    [Parameter(Mandatory = $true)]
    [string]$ZipPath,

    [string]$BackupDir,

    [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 2.0

function Write-Info  { param($m) Write-Host "[ROLLBACK] $m" -ForegroundColor Cyan }
function Write-Ok    { param($m) Write-Host "[ROLLBACK] $m" -ForegroundColor Green }
function Write-WarnM { param($m) Write-Host "[ROLLBACK] $m" -ForegroundColor Yellow }
function Write-Fail  { param($m) Write-Host "[ROLLBACK] $m" -ForegroundColor Red }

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

# ----------------------------------------------------------------------------
# 2. Read the manifest from inside the ZIP (staging).
# ----------------------------------------------------------------------------
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$staging = Join-Path ([System.IO.Path]::GetTempPath()) ("phase-rollback-" + $stamp)
New-Item -ItemType Directory -Path $staging -Force | Out-Null

Expand-Archive -LiteralPath $ZipPath -DestinationPath $staging -Force

$manifestPath = Join-Path $staging 'manifest.json'
if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf)) {
    throw "Package invalid: manifest.json not found at the ZIP root."
}
$manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
$entries = Get-Prop $manifest 'files'
if ($null -eq $entries) { throw "manifest.json has no 'files' array." }

# ----------------------------------------------------------------------------
# 3. Path safety (same rules as apply).
# ----------------------------------------------------------------------------
function Test-EntryPath {
    param([string]$RelPath, [string]$BaseRoot)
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

foreach ($e in $entries) { $null = Test-EntryPath -RelPath (Get-Prop $e 'path') -BaseRoot $ProjectRootFull }

# ----------------------------------------------------------------------------
# 4. Build the rollback plan.
# ----------------------------------------------------------------------------
$removePlan   = New-Object System.Collections.Generic.List[object]
$restorePlan = New-Object System.Collections.Generic.List[object]
$skipped     = New-Object System.Collections.Generic.List[string]

foreach ($e in $entries) {
    $rel = Get-Prop $e 'path'
    $op = Get-Prop $e 'op'
    if ($null -eq $op) { $op = 'create' }
    $target = Test-EntryPath -RelPath $rel -BaseRoot $ProjectRootFull

    if ($op -eq 'create') {
        if (-not (Test-Path -LiteralPath $target)) {
            $skipped.Add("not present (already gone): $rel")
            continue
        }
        $currentHash = (Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash.ToLowerInvariant()
        if ($currentHash -eq (Get-Prop $e 'sha256New')) {
            # Provably ours and untouched since apply -> safe to remove.
            $removePlan.Add([pscustomobject]@{ Path = $rel; Target = $target })
        } else {
            $skipped.Add("MODIFIED by you since apply - NOT removing: $rel")
        }
    }
    elseif ($op -eq 'modify') {
        if ([string]::IsNullOrWhiteSpace($BackupDir)) {
            $skipped.Add("op=modify but no -BackupDir supplied: $rel")
            continue
        }
        $backupFile = Join-Path $BackupDir $rel
        if (-not (Test-Path -LiteralPath $backupFile -PathType Leaf)) {
            $skipped.Add("no backup file for: $rel")
            continue
        }
        $restorePlan.Add([pscustomobject]@{
            Path = $rel; Target = $target; Backup = $backupFile
        })
    }
}

# ----------------------------------------------------------------------------
# 5. Present the plan.
# ----------------------------------------------------------------------------
Write-Host ""
Write-Info "Rollback plan:"
if ($removePlan.Count -gt 0) {
    Write-Host "  Will remove (created by package, unmodified since):"
    foreach ($r in $removePlan) { Write-Host ("    - {0}" -f $r.Path) }
}
if ($restorePlan.Count -gt 0) {
    Write-Host "  Will restore from backup:"
    foreach ($r in $restorePlan) { Write-Host ("    ~ {0}" -f $r.Path) }
}
if ($skipped.Count -gt 0) {
    Write-Host "  Skipped / kept untouched:"
    foreach ($s in $skipped) { Write-Host ("    . {0}" -f $s) -ForegroundColor Yellow
    }
}
if ($removePlan.Count -eq 0 -and $restorePlan.Count -eq 0) {
    Write-WarnM "Nothing to roll back."
    exit 0
}

if ($DryRun) {
    Write-Host ""
    Write-Info "DRY RUN - no changes were made."
    exit 0
}

# ----------------------------------------------------------------------------
# 6. Execute: restore modifies first, remove creates last.
# ----------------------------------------------------------------------------
foreach ($r in $restorePlan) {
    Copy-Item -LiteralPath $r.Backup -Destination $r.Target -Force
    Write-Ok "restored $($r.Path)"
}
foreach ($r in $removePlan) {
    Remove-Item -LiteralPath $r.Target -Force
    Write-Ok "removed   $($r.Path)"
}

Write-Host ""
Write-Ok "Rollback complete. (Directories left empty by removals are left in place - harmless.)"
Write-WarnM "If you had committed the phase, Git still holds the history (nothing here touches Git)."
exit 0
