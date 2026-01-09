# Quick Deploy to Public Website

## Easiest Method: Railway (5 minutes)

### Step 1: Push to GitHub

1. Create a new repository on GitHub
2. Push your code:
   ```bash
   cd trackapply
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/trackapply.git
   git push -u origin main
   ```

### Step 2: Deploy on Railway

1. **Go to Railway:**
   - Visit [railway.app](https://railway.app)
   - Click "Start a New Project"
   - Sign in with GitHub

2. **Deploy from GitHub:**
   - Click "Deploy from GitHub repo"
   - Select your `trackapply` repository
   - Railway will automatically detect Next.js

3. **Get Your Public URL:**
   - Railway will build and deploy automatically
   - Once deployed, click on your service
   - Go to "Settings" → "Networking"
   - Click "Generate Domain" to get a public URL
   - Your app will be live at: `https://your-app-name.up.railway.app`

### Step 3: Test Your Deployment

- Visit your Railway URL
- Test signup, login, and all features
- Data will persist (SQLite database and files are stored on Railway's persistent disk)

---

## Alternative: Render (Also Free)

1. **Go to Render:**
   - Visit [render.com](https://render.com)
   - Sign up with GitHub

2. **Create New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `trackapply` repository

3. **Configure:**
   - **Name**: trackapply (or your choice)
   - **Environment**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or choose paid)

4. **Enable Persistent Disk:**
   - Go to "Settings" → "Persistent Disk"
   - Enable it
   - Mount path: `/opt/render/project/src/data`

5. **Deploy:**
   - Click "Create Web Service"
   - Render will build and deploy
   - Get your URL: `https://trackapply.onrender.com`

---

## What You Get

✅ **Public URL** - Share with anyone  
✅ **HTTPS** - Secure connection (automatic)  
✅ **Persistent Storage** - Your data won't disappear  
✅ **Auto-deploy** - Updates when you push to GitHub  

---

## Important Notes

- **Free tiers have limits**: Railway and Render free tiers may have usage limits
- **Database location**: SQLite file is stored in `/data` directory (persists on Railway/Render)
- **File storage**: Resume files are stored in `/data/users/` (also persists)
- **Custom domain**: You can add your own domain later in settings

---

## Troubleshooting

**Build fails?**
- Check Railway/Render logs
- Ensure all dependencies are in `package.json`
- Make sure `npm run build` works locally first

**Database errors?**
- The `data/` directory is created automatically
- Check file permissions in logs

**Can't access the site?**
- Wait a few minutes for deployment to complete
- Check the deployment logs
- Ensure the service is running (not sleeping)

---

## Next Steps After Deployment

1. Test all features thoroughly
2. Share your public URL
3. Consider adding a custom domain
4. Set up monitoring (optional)
5. Enable backups (for production use)
