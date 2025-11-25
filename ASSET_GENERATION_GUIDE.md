# 🎨 Complete Asset Generation Guide

## Overview

I've created a **Harvest Moon-style pixel art generator** that creates all game assets automatically. No artistic skills needed!

## 🚀 Quick Start (3 Steps)

### Step 1: Generate Assets

Open the generator in your browser:

```bash
# Option 1: Double-click
tools/generate-assets.html

# Option 2: Open with browser
open tools/generate-assets.html

# Option 3: Use a local server
cd tools
npx http-server -c-1
# Then open http://localhost:8080/generate-assets.html
```

### Step 2: Download Assets

1. Click **"🎨 Generate All Assets"** button
2. Click **"📦 Download All as ZIP"** button
3. Extract `farming-game-assets.zip` to your project:
   ```bash
   unzip farming-game-assets.zip -d game/
   ```

### Step 3: Update Game Configuration

```bash
# If you have Node.js installed:
node tools/update-game-data.js

# Or manually update game/data/game-data.json (see below)
```

**That's it!** Reload your game and enjoy pixel art graphics! 🎮

---

## 📦 What Gets Generated

### Complete Asset List

| Asset | Size | Description |
|-------|------|-------------|
| **player.png** | 96×128 | Player spritesheet (4 directions × 3 frames) |
| **crops.png** | 256×64 | All crops with 4 growth stages |
| **tileset.png** | 256×256 | Ground tiles (grass, dirt, water, etc.) |
| **anna_portrait.png** | 64×64 | Shopkeeper portrait |
| **tom_portrait.png** | 64×64 | Farmer portrait |
| **hoe.png** | 32×32 | Hoe tool icon |
| **wateringCan.png** | 32×32 | Watering can icon |
| **sickle.png** | 32×32 | Sickle icon |
| **axe.png** | 32×32 | Axe icon |
| **pickaxe.png** | 32×32 | Pickaxe icon |
| **seed_turnip.png** | 32×32 | Turnip seed packet |
| **seed_potato.png** | 32×32 | Potato seed packet |
| **seed_tomato.png** | 32×32 | Tomato seed packet |
| **seed_corn.png** | 32×32 | Corn seed packet |
| **ui_elements.png** | 256×256 | UI buttons and panels |

**Total: 15 assets** covering all game needs!

---

## 🎨 Art Style Details

### Harvest Moon / Stardew Valley Inspired

- **Pixel Art**: Clean, retro 16-bit style
- **Color Palette**: Warm, earthy farming colors
- **Tile Size**: 16×16 base (scales to 32×32)
- **Character Size**: 32×32 per frame
- **Style**: Simple, readable, nostalgic

### Color Palette

```css
/* Character Colors */
Skin:        #fdbcb4
Hair Brown:  #8b4513
Hair Pink:   #ff6b9d
Hair Dark:   #654321

/* Nature Colors */
Grass Light: #7cb342
Grass Dark:  #689f38
Dirt:        #8b7355
Tilled Soil: #6d4c41
Watered:     #4e342e

/* Water & Sky */
Water:       #2196f3
Water Light: #64b5f6

/* Wood & Stone */
Wood:        #5d4037
Wood Light:  #8b4513
Stone:       #757575
Stone Dark:  #616161

/* Crops */
Plant Green: #4a7c59
Leaf Green:  #6b9b37
Tomato Red:  #ff4444
Corn Yellow: #ffd700
```

---

## 🔧 Manual Setup (If Not Using Script)

If you don't have Node.js, manually update `game/data/game-data.json`:

### 1. Update Assets Array

```json
{
  "assets": [
    {
      "name": "player",
      "type": "spritesheet",
      "url": "assets/player.png",
      "width": 96,
      "height": 128,
      "rows": 4,
      "cols": 3
    },
    {
      "name": "crops",
      "type": "spritesheet",
      "url": "assets/crops.png",
      "width": 256,
      "height": 64,
      "rows": 4,
      "cols": 16
    },
    {
      "name": "tileset",
      "type": "image",
      "url": "assets/tileset.png",
      "width": 256,
      "height": 256
    }
  ]
}
```

### 2. Update Animations

```json
{
  "animations": [
    {
      "name": "walk_down",
      "frames": [
        { "key": "player", "frameIndex": 0 },
        { "key": "player", "frameIndex": 1 },
        { "key": "player", "frameIndex": 2 }
      ],
      "frameDuration": 0.15,
      "loop": true
    },
    {
      "name": "walk_up",
      "frames": [
        { "key": "player", "frameIndex": 3 },
        { "key": "player", "frameIndex": 4 },
        { "key": "player", "frameIndex": 5 }
      ],
      "frameDuration": 0.15,
      "loop": true
    },
    {
      "name": "walk_left",
      "frames": [
        { "key": "player", "frameIndex": 6 },
        { "key": "player", "frameIndex": 7 },
        { "key": "player", "frameIndex": 8 }
      ],
      "frameDuration": 0.15,
      "loop": true
    },
    {
      "name": "walk_right",
      "frames": [
        { "key": "player", "frameIndex": 9 },
        { "key": "player", "frameIndex": 10 },
        { "key": "player", "frameIndex": 11 }
      ],
      "frameDuration": 0.15,
      "loop": true
    }
  ]
}
```

### 3. Update NPC Portraits

```json
{
  "npcs": {
    "anna": {
      "portrait": "assets/anna_portrait.png",
      ...
    },
    "tom": {
      "portrait": "assets/tom_portrait.png",
      ...
    }
  }
}
```

---

## 🎯 Customization

### Change Colors

Edit `tools/generate-assets.html` and modify color values:

```javascript
// Example: Change player shirt color
const shirt = '#4a90e2';  // Change to '#ff0000' for red
```

### Change Sizes

```javascript
// Example: Make player bigger
canvas.width = 128;   // Instead of 96
canvas.height = 192;  // Instead of 128
```

### Add New Assets

Add a new generator function:

```javascript
function generateNewAsset() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    
    // Draw your asset
    drawRect(ctx, 0, 0, 32, 32, '#ff0000', 1);
    
    return canvas;
}

// Add to assetList
{ name: 'newAsset', generator: generateNewAsset, scale: 1 }
```

---

## 🐛 Troubleshooting

### Assets Not Showing in Game

1. **Check file paths:**
   ```bash
   ls game/assets/
   # Should show: player.png, crops.png, etc.
   ```

2. **Verify game-data.json:**
   - Open `game/data/game-data.json`
   - Check `assets` array has correct URLs
   - URLs should be relative: `"assets/player.png"`

3. **Clear browser cache:**
   - Press `Ctrl+Shift+R` (Windows/Linux)
   - Press `Cmd+Shift+R` (Mac)

4. **Check browser console:**
   - Press `F12`
   - Look for 404 errors
   - Verify asset URLs are correct

### Generator Not Working

1. **Use modern browser:**
   - Chrome, Firefox, Edge, Safari (latest versions)
   - HTML5 Canvas support required

2. **Enable JavaScript:**
   - Check browser settings
   - Disable ad blockers if needed

3. **Check console for errors:**
   - Press `F12` → Console tab
   - Look for error messages

### ZIP Download Fails

1. **Try individual downloads:**
   - Click "Download PNG" on each asset
   - Manually create `game/assets/` folder
   - Move files there

2. **Check browser permissions:**
   - Allow downloads in browser settings
   - Check download folder isn't full

---

## 📊 Asset Specifications

### Player Spritesheet Layout

```
Frame Layout (96×128):
┌────────┬────────┬────────┐
│ Down 0 │ Down 1 │ Down 2 │  Row 0 (0-31px)
├────────┼────────┼────────┤
│ Up 0   │ Up 1   │ Up 2   │  Row 1 (32-63px)
├────────┼────────┼────────┤
│ Left 0 │ Left 1 │ Left 2 │  Row 2 (64-95px)
├────────┼────────┼────────┤
│Right 0 │Right 1 │Right 2 │  Row 3 (96-127px)
└────────┴────────┴────────┘
  Col 0    Col 1    Col 2
 (0-31)  (32-63)  (64-95)
```

### Crop Spritesheet Layout

```
Crop Layout (256×64):
┌────────┬────────┬────────┬────────┐
│Turnip 0│Turnip 1│Turnip 2│Turnip 3│  Row 0
├────────┼────────┼────────┼────────┤
│Potato 0│Potato 1│Potato 2│Potato 3│  Row 1
├────────┼────────┼────────┼────────┤
│Tomato 0│Tomato 1│Tomato 2│Tomato 3│  Row 2
├────────┼────────┼────────┼────────┤
│ Corn 0 │ Corn 1 │ Corn 2 │ Corn 3 │  Row 3
└────────┴────────┴────────┴────────┘
Stage:    Seed     Small    Growing  Mature
```

---

## 🚀 Advanced Usage

### Batch Generate Multiple Styles

Create variations by modifying colors:

```javascript
// Generate 3 player variations
const hairColors = ['#8b4513', '#ff6b9d', '#654321'];
hairColors.forEach((color, i) => {
    // Modify generator to use color
    // Save as player_variant_${i}.png
});
```

### Export to Other Formats

```javascript
// Export as WebP (smaller file size)
canvas.toBlob(blob => {
    // Save blob
}, 'image/webp', 0.9);

// Export as Base64 (embed in code)
const dataUrl = canvas.toDataURL('image/png');
```

### Integrate with Build Process

```bash
# Add to package.json scripts
{
  "scripts": {
    "generate-assets": "node tools/update-game-data.js",
    "build": "npm run generate-assets && ..."
  }
}
```

---

## 📚 Resources

### Learn More About Pixel Art

- [Pixel Art Tutorial](https://lospec.com/pixel-art-tutorials)
- [Color Palette Generator](https://lospec.com/palette-list)
- [Pixel Art Tools](https://www.piskelapp.com/)

### Harvest Moon Style References

- Study original Harvest Moon (SNES) sprites
- Look at Stardew Valley pixel art
- Check out farming game sprite packs on itch.io

---

## ✅ Checklist

Before deploying your game:

- [ ] Generated all assets
- [ ] Downloaded and extracted to `game/assets/`
- [ ] Updated `game-data.json` with asset URLs
- [ ] Tested game locally (assets load correctly)
- [ ] Verified animations play smoothly
- [ ] Checked all NPCs show portraits
- [ ] Confirmed tools show correct icons
- [ ] Tested on different browsers
- [ ] Optimized asset file sizes if needed
- [ ] Committed assets to git repository

---

## 🎉 You're Done!

Your farming game now has beautiful Harvest Moon-style pixel art! 

**Next Steps:**
1. Customize colors to match your vision
2. Add more crops and characters
3. Create seasonal variations
4. Design special event graphics
5. Share your game with the world! 🌾

Enjoy your pixel art farming adventure! 🎮✨
