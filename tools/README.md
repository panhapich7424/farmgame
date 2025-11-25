# 🎨 Asset Generation Tool

## Quick Start

1. **Open the generator:**
   ```bash
   # Open in browser
   open tools/generate-assets.html
   # or just double-click the file
   ```

2. **Generate assets:**
   - Click "🎨 Generate All Assets" button
   - All pixel art assets will be generated instantly

3. **Download:**
   - Click "📦 Download All as ZIP" to get all assets at once
   - Or click individual "Download PNG" buttons for specific assets

4. **Install assets:**
   ```bash
   # Extract the ZIP to game/assets/
   unzip farming-game-assets.zip -d game/
   ```

## Generated Assets

### Spritesheets
- **player.png** (96x128) - Player character with 4 directions × 3 animation frames
- **crops.png** (256x64) - All crops with 4 growth stages
- **tileset.png** (256x256) - Ground tiles (grass, dirt, tilled, watered, stone, wood, water, sand)

### Character Portraits (64x64)
- **anna_portrait.png** - Shopkeeper Anna
- **tom_portrait.png** - Farmer Tom

### Tool Icons (32x32)
- **hoe.png**
- **wateringCan.png**
- **sickle.png**
- **axe.png**
- **pickaxe.png**

### Seed Icons (32x32)
- **seed_turnip.png**
- **seed_potato.png**
- **seed_tomato.png**
- **seed_corn.png**

### UI Elements (256x256)
- **ui_elements.png** - Buttons, panels, progress bars

## Art Style

**Harvest Moon / Stardew Valley Inspired:**
- 16x16 base tile size
- 32x32 character sprites
- Warm, earthy color palette
- Simple, clean pixel art
- Retro farming game aesthetic

## Color Palette

```
Skin:    #fdbcb4
Hair:    #8b4513, #ff6b9d, #654321
Grass:   #7cb342, #689f38
Dirt:    #8b7355, #6d4c41
Water:   #2196f3, #64b5f6
Wood:    #5d4037, #8b4513
Stone:   #757575, #616161
Crops:   #4a7c59, #6b9b37, #ff4444, #ffd700
```

## Customization

Edit `generate-assets.html` to customize:
- Colors (change hex values in generator functions)
- Sizes (modify canvas dimensions)
- Designs (edit pixel drawing code)
- Add new assets (create new generator functions)

## Technical Details

- Pure HTML5 Canvas API
- No external dependencies (except JSZip for ZIP download)
- Pixel-perfect rendering
- Transparent backgrounds for icons
- Optimized for game engines (Phaser, PixiJS, etc.)

## Tips

1. **Scaling:** Assets are designed for 1x or 2x scaling
2. **Transparency:** Tool and seed icons have transparent backgrounds
3. **Spritesheets:** Follow standard grid layouts for easy slicing
4. **Colors:** Use consistent palette across all assets

## Next Steps

After generating assets:

1. Place in `game/assets/` folder
2. Update `game/data/game-data.json` with asset URLs
3. Reload game to see pixel art graphics!

Example game-data.json update:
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
    }
  ]
}
```

Enjoy your pixel art farming game! 🌾
