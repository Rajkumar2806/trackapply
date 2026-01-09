#!/bin/bash

# GitHub Setup Script for TrackApply
# Run this script in Git Bash

echo "=== TrackApply GitHub Setup ==="
echo ""

# Check if git is installed
if command -v git &> /dev/null; then
    GIT_VERSION=$(git --version)
    echo "✓ Git is installed: $GIT_VERSION"
else
    echo "✗ Git is not installed"
    echo ""
    echo "Please install Git first:"
    echo "1. Download from: https://git-scm.com/download/win"
    echo "2. During installation, select 'Add Git to PATH'"
    echo "3. Restart Git Bash and run this script again"
    exit 1
fi

echo ""

# Navigate to project directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"
echo "Current directory: $(pwd)"
echo ""

# Check if already a git repository
if [ -d ".git" ]; then
    echo "✓ Git repository already initialized"
else
    echo "Initializing Git repository..."
    git init
    echo "✓ Git repository initialized"
fi

echo ""

# Check if files are already committed
if git diff-index --quiet HEAD -- 2>/dev/null; then
    LAST_COMMIT=$(git log -1 --oneline 2>/dev/null)
    if [ -n "$LAST_COMMIT" ]; then
        echo "✓ Files already committed"
        echo "  Last commit: $LAST_COMMIT"
    else
        echo "Adding files to Git..."
        git add .
        git commit -m "Initial commit: TrackApply job application tracker"
        echo "✓ Files committed"
    fi
else
    echo "Adding files to Git..."
    git add .
    git commit -m "Initial commit: TrackApply job application tracker"
    echo "✓ Files committed"
fi

echo ""

# Check if remote is already set
REMOTE=$(git remote get-url origin 2>/dev/null)
if [ -n "$REMOTE" ]; then
    echo "✓ Remote 'origin' already set: $REMOTE"
    echo ""
    echo "To push to GitHub, run:"
    echo "  git push -u origin main"
else
    echo "⚠ Remote 'origin' not set"
    echo ""
    echo "Next steps:"
    echo "1. Create a repository on GitHub.com"
    echo "2. Then run:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/trackapply.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    echo "See GITHUB_SETUP.md for detailed instructions"
fi

echo ""
echo "=== Setup Complete ==="
