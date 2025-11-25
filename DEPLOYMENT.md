# 🚀 Deployment Guide - Render.com

## Quick Deploy to Render.com

### Option 1: Using Render Dashboard (Easiest)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Phaser farming game"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Create New Static Site on Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Static Site"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `farming-rpg` (or your choice)
     - **Branch**: `main`
     - **Build Command**: Leave empty or use `echo "No build needed"`
     - **Publish Directory**: `game`
   - Click "Create Static Site"

3. **Done!** 
   - Your game will be live at: `https://farming-rpg.onrender.com`
   - Render will auto-deploy on every git push

### Option 2: Using render.yaml (Automatic)

1. **Push to GitHub** (with render.yaml included)
   ```bash
   git init
   git add .
   git commit -m "Initial commit with render.yaml"
   git push -u origin main
   ```

2. **Create from Blueprint**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Blueprint"
   - Connect your repository
   - Render will automatically detect `render.yaml` and configure everything

3. **Deploy**
   - Click "Apply" and your site will deploy automatically

## Configuration Details

### Build Settings
```
Build Command: (leave empty)
Publish Directory: game
```

### Why No Build Command?
This is a **pure static site** using:
- ES6 modules (native browser support)
- Phaser 3 via CDN
- No bundler (Webpack, Vite, etc.)
- No transpilation needed

### File Structure for Render
```
your-repo/
├── render.yaml          # Render configuration (optional)
├── game/                # ← This is your publish directory
│   ├── index.html
│   ├── main.js
│   ├── scenes/
│   ├── systems/
│   ├── ui/
│   └── data/
└── README.md
```

## Alternative Deployment Options

### Deploy to Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd game
netlify deploy --prod
```

**Netlify Settings:**
- Build command: (leave empty)
- Publish directory: `.` (since you're in game folder)

### Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd game
vercel --prod
```

### Deploy to GitHub Pages
```bash
# Push game folder to gh-pages branch
git subtree push --prefix game origin gh-pages
```

Then enable GitHub Pages in repository settings pointing to `gh-pages` branch.

### Deploy to Firebase Hosting
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Initialize
firebase init hosting
# Choose 'game' as public directory
# Configure as single-page app: No

# Deploy
firebase deploy
```

## Custom Domain Setup (Render)

1. Go to your static site settings on Render
2. Click "Custom Domain"
3. Add your domain (e.g., `myfarm.com`)
4. Update your DNS records:
   ```
   Type: CNAME
   Name: www (or @)
   Value: your-site.onrender.com
   ```
5. Render will automatically provision SSL certificate

## Environment Variables (Optional)

If you want to use Firebase Storage for game data:

1. In Render dashboard, go to "Environment"
2. Add environment variable:
   ```
   Key: GAME_DATA_URL
   Value: https://your-firebase-storage-url/game-data.json
   ```

3. Update `game/index.html` to use it:
   ```html
   <script>
       window.GAME_DATA_URL = '%GAME_DATA_URL%' || 'data/game-data.json';
   </script>
   ```

## Troubleshooting

### Issue: 404 on page refresh
**Solution**: Render static sites don't need this fix (unlike SPAs), but if needed, add to render.yaml:
```yaml
routes:
  - type: rewrite
    source: /*
    destination: /index.html
```

### Issue: ES modules not loading
**Solution**: Ensure your server sends correct MIME types. Render does this automatically for `.js` files.

### Issue: Game data not loading
**Solution**: Check browser console. Verify `game/data/game-data.json` exists and is valid JSON.

### Issue: Phaser not loading
**Solution**: Check internet connection. Phaser loads from CDN. For offline, download Phaser and host locally.

## Performance Optimization

### Enable Compression (Render does this automatically)
Render automatically serves files with gzip/brotli compression.

### Add Cache Headers
Create `game/_headers` file:
```
/*
  Cache-Control: public, max-age=3600

/data/*
  Cache-Control: public, max-age=300

/assets/*
  Cache-Control: public, max-age=31536000
```

### CDN (Render Pro)
Upgrade to Render Pro for automatic CDN distribution.

## Monitoring

### Check Deployment Status
```bash
# View logs
render logs -s your-service-name

# Check status
render services list
```

### Analytics
Add Google Analytics or Plausible to `game/index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Cost

**Render Static Sites**: 
- **Free tier**: Perfect for this game
  - 100 GB bandwidth/month
  - Automatic SSL
  - Global CDN
  - Auto-deploy from Git

## Quick Commands Reference

```bash
# Deploy to Render (after git push)
# Automatic via GitHub integration

# Test locally before deploy
cd game
npx http-server -c-1

# Check if files are ready
ls -la game/

# Validate JSON
cat game/data/game-data.json | python -m json.tool
```

## Post-Deployment Checklist

- [ ] Game loads without errors
- [ ] All controls work (WASD, E, I, ESC)
- [ ] Farming mechanics work (till, plant, water, harvest)
- [ ] Shop opens and transactions work
- [ ] NPCs appear and dialogue works
- [ ] Save/load works (check browser LocalStorage)
- [ ] Time progresses correctly
- [ ] Tasks track progress
- [ ] Mobile responsive (if needed)

## Support

If you encounter issues:
1. Check Render logs in dashboard
2. Check browser console (F12)
3. Verify all files uploaded correctly
4. Test locally first with `npx http-server`

---

**Your game is now live!** 🎮🌾

Share your game URL and enjoy farming!
