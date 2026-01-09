# GitHub Setup Script for TrackApply
# Run this script after installing Git

Write-Host "=== TrackApply GitHub Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if git is installed
try {
    $gitVersion = git --version
    Write-Host "✓ Git is installed: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git is not installed or not in PATH" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Git first:" -ForegroundColor Yellow
    Write-Host "1. Download from: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "2. During installation, select 'Add Git to PATH'" -ForegroundColor Yellow
    Write-Host "3. Restart PowerShell and run this script again" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Navigate to project directory
$projectDir = $PSScriptRoot
Set-Location $projectDir
Write-Host "Current directory: $projectDir" -ForegroundColor Gray
Write-Host ""

# Check if already a git repository
if (Test-Path ".git") {
    Write-Host "✓ Git repository already initialized" -ForegroundColor Green
} else {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Git repository initialized" -ForegroundColor Green
}

Write-Host ""

# Check if files are already committed
$status = git status --porcelain
if ($status -eq $null) {
    $lastCommit = git log -1 --oneline 2>$null
    if ($lastCommit) {
        Write-Host "✓ Files already committed" -ForegroundColor Green
        Write-Host "  Last commit: $lastCommit" -ForegroundColor Gray
    } else {
        Write-Host "Adding files to Git..." -ForegroundColor Yellow
        git add .
        git commit -m "Initial commit: TrackApply job application tracker"
        Write-Host "✓ Files committed" -ForegroundColor Green
    }
} else {
    Write-Host "Adding files to Git..." -ForegroundColor Yellow
    git add .
    git commit -m "Initial commit: TrackApply job application tracker"
    Write-Host "✓ Files committed" -ForegroundColor Green
}

Write-Host ""

# Check if remote is already set
$remote = git remote get-url origin 2>$null
if ($remote) {
    Write-Host "✓ Remote 'origin' already set: $remote" -ForegroundColor Green
    Write-Host ""
    Write-Host "To push to GitHub, run:" -ForegroundColor Yellow
    Write-Host "  git push -u origin main" -ForegroundColor White
} else {
    Write-Host "⚠ Remote 'origin' not set" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Create a repository on GitHub.com" -ForegroundColor White
    Write-Host "2. Then run:" -ForegroundColor White
    Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/trackapply.git" -ForegroundColor Gray
    Write-Host "   git branch -M main" -ForegroundColor Gray
    Write-Host "   git push -u origin main" -ForegroundColor Gray
    Write-Host ""
    Write-Host "See GITHUB_SETUP.md for detailed instructions" -ForegroundColor Gray
}

Write-Host ""
Write-Host "=== Setup Complete ===" -ForegroundColor Cyan
