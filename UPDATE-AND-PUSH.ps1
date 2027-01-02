# ============================================================================
#  UPDATE-AND-PUSH.ps1  --  applies the extracted update and pushes it, in one go.
#
#  Run it from the portfolio folder AFTER extracting the release zip there:
#
#      PS C:\dev\bekalu-portfolio> powershell -NoProfile -ExecutionPolicy Bypass -File .\UPDATE-AND-PUSH.ps1
#
#  It does, in order:
#    1. APPLY-UPDATE.ps1  (moves stale files to a dated backup folder, installs
#       dependencies, validates every content file, type-checks, lints, and
#       makes the production build). Press Enter once when it asks.
#    2. if everything passed: git add -A, git commit, git push.
#  Nothing is pushed unless the build passed. Vercel redeploys by itself after
#  the push. Works with Windows PowerShell 5.1 and PowerShell 7. ASCII only.
# ============================================================================

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -LiteralPath $root

function Say($text) { Write-Host ""; Write-Host $text -ForegroundColor Cyan }
function Ok($text)  { Write-Host ("  OK   " + $text) -ForegroundColor Green }

Say "Portfolio update: apply and push"
Write-Host ("  Folder: " + $root)

# ---- 0. sanity: a portfolio clone with the extracted release ----------------
if (-not (Test-Path -LiteralPath (Join-Path $root "package.json"))) {
    Write-Host "  X No package.json here: extract the release zip into your portfolio folder first." -ForegroundColor Red
    exit 1
}
if (-not (Test-Path -LiteralPath (Join-Path $root "APPLY-UPDATE.ps1"))) {
    Write-Host "  X APPLY-UPDATE.ps1 is missing: the zip was not extracted into this folder." -ForegroundColor Red
    exit 1
}
if (-not (Test-Path -LiteralPath (Join-Path $root ".git"))) {
    Write-Host "  X This folder is not a git clone. Push from the folder you cloned from GitHub." -ForegroundColor Red
    exit 1
}
$version = (Get-Content -LiteralPath (Join-Path $root "package.json") -Raw | ConvertFrom-Json).version
Say ("Site version in this folder: " + $version)

# ---- 1. apply (backup, install, check, build) --------------------------------
Say "1. Applying the update (APPLY-UPDATE.ps1). Press Enter when it asks."
& (Join-Path $root "APPLY-UPDATE.ps1")
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "  X The update did not finish cleanly, so nothing was committed or pushed." -ForegroundColor Red
    Write-Host "    Read the lines above, fix what they name, then run this script again." -ForegroundColor Red
    exit 1
}
Ok "update applied and verified"

# ---- 2. commit and push -----------------------------------------------------
Say "2. Committing and pushing"
$dirty = @(git status --porcelain)
if ($dirty.Count -eq 0) {
    Write-Host "  Nothing changed since the last commit, so there is nothing to push." -ForegroundColor Yellow
    exit 0
}
git add -A
if ($LASTEXITCODE -ne 0) { Write-Host "  X git add failed." -ForegroundColor Red; exit 1 }
$message = "Site v" + $version + ": demo videos front and centre, UAT Prep Pro demo added, case studies rewritten"
git commit -m $message
if ($LASTEXITCODE -ne 0) { Write-Host "  X git commit failed. Is your git name and e-mail set (git config user.name / user.email)?" -ForegroundColor Red; exit 1 }
Ok ("committed: " + $message)
Say "Pushing to GitHub (this uploads the videos, about 50 MB: give it a minute)"
# a clone made with git clone already tracks its branch; a folder turned into a
# repository by hand does not, so the first push sets the upstream itself
$upstream = (git rev-parse --abbrev-ref --symbolic-full-name "@{u}" 2>$null)
if ($LASTEXITCODE -eq 0 -and $upstream) { git push } else { git push -u origin HEAD }
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "  X The push was refused. Common reasons:" -ForegroundColor Red
    Write-Host "    - the remote has commits you do not have:  run  git pull --rebase , then this script again"
    Write-Host "    - sign-in: GitHub asks in a window; complete it, then run this script again"
    exit 1
}
Ok "pushed"
Say "Done. Vercel redeploys by itself in 2 to 4 minutes."
Write-Host "  Live site:  https://bekalu-portfolio-topaz.vercel.app"
Write-Host "  Check:      https://bekalu-portfolio-topaz.vercel.app/work/uat-prep-pro  (the demo video sits under the title)"
exit 0
