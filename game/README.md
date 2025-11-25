# 🌾 DemoFarm - Phaser 3 Farming RPG

A complete farming RPG built with Phaser 3 (ES modules) following a modular, data-driven architecture.

## 🚀 Quick Start

### Run Locally

1. **Start a local HTTP server** (required for ES modules):
   ```bash
   # Option 1: Using npx
   npx http-server -c-1
   
   # Option 2: Using Python
   python -m http.server 8000
   
   # Option 3: Using Node.js http-server
   npm install -g http-server
   http-server -c-1
   ```

2. **Open in browser**:
   - Navigate to `http://localhost:8080` (or the port shown)
   - The game will load automatically

### Using Firebase Storage

To load game data from Firebase Storage instead of local JSON:

1. Set the data URL in `index.html` before the main.js script:
   ```html
   <script>
       window.GAME_DATA_URL = 'https://your-firebase-storage.com/exports/game-data.json';
   </script>
   ```

2. The game will automatically fetch from this URL instead of `/data/game-data.json`

## 🎮 How to Play

### Controls
- **WASD** or **Arrow Keys** - Move player
- **E** or **Space** or **Z** - Interact (use tools, talk to NPCs, harvest)
- **I** - Toggle inventory
- **ESC** - Save game
- **1-5** - Quick equip tools (future feature)

### Gameplay Loop

1. **Till Soil** - Equip hoe and press E on farmland
2. **Plant Seeds** - Equip seeds and press E on tilled soil
3. **Water Daily** - Equip watering can and press E on planted crops
4. **Harvest** - Press E on fully grown crops (they'll show the crop emoji)
5. **Sell Crops** - Visit the shop (near Anna) and sell your harvest
6. **Buy Seeds** - Purchase more seeds from the shop
7. **Complete Tasks** - Check the task panel on the right

### Game Systems

#### 🌱 Farming System
- Till soil with hoe
- Plant seeds (check season compatibility)
- Water crops daily for growth
- Rainy weather auto-waters all crops
- Some crops regrow after harvest (tomatoes)

#### ⏰ Time System
- Real-time clock (1 game minute = 1 real second)
- Day/night cycle
- Four seasons: Spring, Summer, Fall, Winter
- Weather: Sunny, Rainy, Storm
- Each season lasts 28 days

#### 👥 NPC System
- NPCs follow daily schedules
- Talk to NPCs to build friendship
- Anna (shopkeeper) - Available 9 AM - 5 PM near shop
- Tom (farmer) - Wanders around the farm

#### 🏪 Shop System
- Open 8 AM - 6 PM
- Buy seeds and tools
- Sell harvested crops for money
- Starting money: 500G

#### 📦 Inventory System
- 30 item slots
- Stackable items
- Equip tools and seeds
- Starting items: Hoe, Watering Can, 10 Turnip Seeds

#### 📋 Task System
- Complete tasks for rewards
- Track progress in the task panel
- Earn money and items

#### 💾 Save System
- Auto-saves on new day
- Manual save with ESC key
- Uses LocalStorage by default
- Firebase Firestore support (configurable)

## 📁 Project Structure

```
game/
├── index.html              # Entry point
├── main.js                 # Phaser config and initialization
├── scenes/
│   ├── BootScene.js       # Initial loading scene
│   ├── LoadScene.js       # Asset and data loading
│   ├── GameScene.js       # Main game world
│   └── UIScene.js         # UI overlay management
├── systems/
│   ├── PlayerSystem.js    # Player movement and stats
│   ├── InputSystem.js     # Keyboard input handling
│   ├── TimeSystem.js      # Time, day, season, weather
│   ├── FarmingSystem.js   # Crop growth and soil management
│   ├── InventorySystem.js # Item management
│   ├── NPCSystem.js       # NPC schedules and dialogue
│   ├── ShopSystem.js      # Buy/sell transactions
│   ├── TaskSystem.js      # Quest/task tracking
│   └── SaveSystem.js      # Save/load functionality
├── ui/
│   ├── HUD.js            # Always-on heads-up display
│   ├── InventoryUI.js    # Inventory overlay
│   ├── ShopUI.js         # Shop interface
│   ├── DialogueUI.js     # NPC dialogue box
│   └── TaskUI.js         # Task panel
└── data/
    └── game-data.json    # All game data (crops, NPCs, items, etc.)
```

## 🔧 Technical Details

### Architecture
- **Pure ES Modules** - No build tools required
- **Data-Driven** - All game content in JSON
- **Event-Driven** - Systems communicate via events
- **Modular** - Each system is independent and reusable

### Game Data Schema

The `game-data.json` file contains all game content:

```json
{
  "meta": { "gameName": "DemoFarm", "version": "0.1" },
  "player": { "startX": 400, "startY": 300, "speed": 150, "staminaMax": 100 },
  "maps": { "farm": { "tileSize": 16, "width": 50, "height": 40 } },
  "crops": { "turnip": { "name": "Turnip", "growthStages": 3, ... } },
  "items": { "seed_turnip": { "name": "Turnip Seeds", "buyPrice": 30, ... } },
  "npcs": { "anna": { "name": "Anna", "schedule": [...], "dialogue": {...} } },
  "shops": { "general": { "open": "08:00", "close": "18:00", "items": [...] } },
  "tasks": { "t1": { "title": "Plant 3 Turnips", "type": "deliver_or_grow", ... } }
}
```

### Extending the Game

#### Add New Crops
Edit `game-data.json`:
```json
"crops": {
  "newcrop": {
    "name": "New Crop",
    "growthStages": 4,
    "daysPerStage": [1, 2, 2, 1],
    "season": ["spring"],
    "regrow": false,
    "seedItemId": "seed_newcrop",
    "sellPrice": 200
  }
}
```

#### Add New NPCs
```json
"npcs": {
  "newNPC": {
    "name": "New NPC",
    "emoji": "🧑",
    "schedule": [
      { "from": "06:00", "to": "18:00", "map": "farm", "x": 400, "y": 300 }
    ],
    "dialogue": {
      "greeting": ["Hello!"],
      "default": ["Nice day!"]
    }
  }
}
```

#### Add New Tasks
```json
"tasks": {
  "newTask": {
    "title": "Harvest 10 Turnips",
    "type": "deliver_or_grow",
    "target": "turnip",
    "amount": 10,
    "reward": { "money": 1000 }
  }
}
```

## 🎨 Customization

### Using Custom Sprites

Replace placeholder emojis with actual sprites:

1. Add sprite URLs to `game-data.json`:
   ```json
   "assets": [
     {
       "name": "player",
       "type": "spritesheet",
       "url": "assets/sprites/player.png",
       "width": 96,
       "height": 128,
       "rows": 4,
       "cols": 3
     }
   ]
   ```

2. The LoadScene will automatically load and use these sprites

### Firebase Integration

To use Firebase Firestore for saves:

1. Include Firebase SDK in `index.html`
2. Set `useFirebase = true` in `SaveSystem.js`
3. Implement Firebase methods in `SaveSystem.js`

## 🐛 Troubleshooting

### Game doesn't load
- Make sure you're using an HTTP server (not file://)
- Check browser console for errors
- Verify `game-data.json` is valid JSON

### Sprites don't show
- Empty sprite URLs use emoji placeholders (this is intentional)
- Add actual sprite URLs to `game-data.json` to use images

### Save doesn't work
- Check browser LocalStorage is enabled
- Clear browser cache if save is corrupted
- Use browser DevTools > Application > LocalStorage to inspect

## 📝 Credits

Built with:
- **Phaser 3** - HTML5 game framework
- **Vanilla JavaScript** - ES6+ modules
- **LocalStorage API** - Save persistence

## 📄 License

Free to use and modify for learning and commercial purposes.

---

**Enjoy farming!** 🌾
