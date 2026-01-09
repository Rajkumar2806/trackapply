# GitHub Setup Guide

## Step 1: Install Git (if not installed)

### Option A: Download Git for Windows
1. Go to [https://git-scm.com/download/win](https://git-scm.com/download/win)
2. Download and install Git for Windows
3. During installation, select "Add Git to PATH"
4. Restart your terminal/PowerShell after installation

### Option B: Install via Winget (Windows Package Manager)
```powershell
winget install --id Git.Git -e --source winget
```

### Verify Installation
Open a new PowerShell window and run:
```powershell
git --version
```

---

## Step 2: Initialize Git Repository

Once Git is installed, run these commands in PowerShell:

```powershell
cd c:\Users\rajku\.cursor\trackapply
git init
git add .
git commit -m "Initial commit: TrackApply job application tracker"
```

---

## Step 3: Create GitHub Repository

### Method 1: Using GitHub Website (Easiest)

1. **Go to GitHub:**
   - Visit [github.com](https://github.com)
   - Sign in (or create an account)

2. **Create New Repository:**
   - Click the "+" icon in top right
   - Select "New repository"
   - Repository name: `trackapply` (or your choice)
   - Description: "Job application tracker with resume version locking"
   - Choose: **Private** (recommended for personal projects) or **Public**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
   - Click "Create repository"

3. **Copy the repository URL:**
   - GitHub will show you commands
   - Copy the URL (looks like: `https://github.com/YOUR_USERNAME/trackapply.git`)

### Method 2: Using GitHub CLI (if installed)

```powershell
gh repo create trackapply --private --source=. --remote=origin --push
```

---

## Step 4: Connect and Push to GitHub

After creating the repository on GitHub, run these commands:

```powershell
cd c:\Users\rajku\.cursor\trackapply

# Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/trackapply.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** GitHub will ask for your credentials:
- Username: Your GitHub username
- Password: Use a **Personal Access Token** (not your GitHub password)
  - Create one at: [github.com/settings/tokens](https://github.com/settings/tokens)
  - Select "Generate new token (classic)"
  - Give it a name like "TrackApply"
  - Select scope: `repo` (full control of private repositories)
  - Generate and copy the token
  - Use this token as your password when pushing

---

## Step 5: Verify

1. Go to your GitHub repository page
2. You should see all your files
3. Your code is now on GitHub!

---

## Quick Command Reference

```powershell
# Navigate to project
cd c:\Users\rajku\.cursor\trackapply

# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: TrackApply job application tracker"

# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/trackapply.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Troubleshooting

### "git is not recognized"
- Install Git (see Step 1)
- Restart PowerShell/terminal after installation

### "Authentication failed"
- Use Personal Access Token instead of password
- Create token at: github.com/settings/tokens

### "Repository already exists"
- If you already created the repo on GitHub, just run:
  ```powershell
  git remote add origin https://github.com/YOUR_USERNAME/trackapply.git
  git push -u origin main
  ```

### "Remote origin already exists"
- Remove and re-add:
  ```powershell
  git remote remove origin
  git remote add origin https://github.com/YOUR_USERNAME/trackapply.git
  ```

---

## What Gets Uploaded

✅ All source code  
✅ Configuration files  
✅ README and documentation  

❌ `node_modules/` (excluded by .gitignore)  
❌ `data/` directory (excluded - contains database and user files)  
❌ `.env` files (excluded - contains secrets)  

---

## Next Steps After GitHub Setup

1. **Deploy to Railway/Render** (see `QUICK_DEPLOY.md`)
2. **Set up GitHub Actions** (optional, for CI/CD)
3. **Add collaborators** (if working with a team)
