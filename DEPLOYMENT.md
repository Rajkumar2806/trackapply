# Deployment Guide for TrackApply

## Quick Deployment Options

### Option 1: Railway (Recommended for SQLite + File Storage)

Railway supports SQLite databases and persistent file storage, making it perfect for this application.

**Steps:**

1. **Create Railway Account:**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Install Railway CLI:**
   ```bash
   npm install -g @railway/cli
   railway login
   ```

3. **Deploy:**
   ```bash
   cd trackapply
   railway init
   railway up
   ```

4. **Set Environment Variables (if needed):**
   - Railway will automatically detect Next.js
   - The `data/` directory will persist between deployments

5. **Get Public URL:**
   - Railway provides a public URL automatically
   - You can add a custom domain later

**Pros:**
- ✅ Works with SQLite out of the box
- ✅ Persistent file storage
- ✅ Free tier available
- ✅ Easy deployment

**Cons:**
- Free tier has limitations
- May need to upgrade for production use

---

### Option 2: Render (Also Supports Persistent Storage)

**Steps:**

1. **Create Render Account:**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Create New Web Service:**
   - Connect your GitHub repository
   - Or use Render CLI

3. **Configure:**
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Environment: Node

4. **Set Persistent Disk:**
   - Enable "Persistent Disk" in settings
   - Mount at `/opt/render/project/src/data`

**Pros:**
- ✅ Free tier available
- ✅ Persistent storage support
- ✅ Easy GitHub integration

**Cons:**
- Free tier spins down after inactivity
- SQLite may have issues with concurrent writes

---

### Option 3: Vercel (Requires Database Migration)

Vercel is the easiest for Next.js, but requires migrating from SQLite to a cloud database.

**Steps:**

1. **Set up PostgreSQL Database:**
   - Use Vercel Postgres (built-in)
   - Or use Supabase/Neon (free PostgreSQL)

2. **Migrate Database Schema:**
   - Update `lib/db.ts` to use PostgreSQL
   - Use a library like `pg` or `@vercel/postgres`

3. **Set up Cloud Storage:**
   - Use AWS S3, Cloudflare R2, or Vercel Blob
   - Update `lib/fileStorage.ts` to use cloud storage

4. **Deploy:**
   ```bash
   npm install -g vercel
   vercel
   ```

**Pros:**
- ✅ Best Next.js integration
- ✅ Free tier is generous
- ✅ Automatic deployments from GitHub
- ✅ Global CDN

**Cons:**
- ❌ Requires code changes (database + storage)
- ❌ More complex setup

---

## Recommended: Railway Quick Deploy

For the fastest deployment with minimal changes, use Railway.

### Step-by-Step Railway Deployment

1. **Prepare for Deployment:**
   - Ensure all dependencies are in `package.json`
   - Create a `railway.json` (optional, for configuration)

2. **Create `railway.json` (optional):**
   ```json
   {
     "$schema": "https://railway.app/railway.schema.json",
     "build": {
       "builder": "NIXPACKS"
     },
     "deploy": {
       "startCommand": "npm start",
       "restartPolicyType": "ON_FAILURE",
       "restartPolicyMaxRetries": 10
     }
   }
   ```

3. **Deploy via Railway Dashboard:**
   - Go to railway.app
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository
   - Railway will auto-detect Next.js

4. **Or Deploy via CLI:**
   ```bash
   npm install -g @railway/cli
   railway login
   cd trackapply
   railway init
   railway up
   ```

5. **Get Your Public URL:**
   - Railway provides a URL like: `https://your-app-name.up.railway.app`
   - You can customize the domain name

---

## Environment Variables

If you need to set environment variables:

- **NODE_ENV**: `production`
- **PORT**: Railway/Render sets this automatically

---

## Post-Deployment Checklist

- [ ] Test signup/login
- [ ] Test resume upload
- [ ] Test application creation
- [ ] Test follow-up functionality
- [ ] Verify data persistence (restart and check)
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS (automatic on Railway/Render)

---

## Alternative: Quick Deploy Script

I can create a deployment script that:
1. Prepares the app for deployment
2. Creates necessary config files
3. Provides step-by-step instructions

Would you like me to create deployment configuration files for Railway?
