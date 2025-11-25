# 🌾 Farming RPG

A complete 2D farming RPG game inspired by Harvest Moon, built with HTML5 Canvas and vanilla JavaScript.

## 🎮 How to Play

1. Open `index.html` in a web browser
2. Click "New Game" to start
3. Manage your farm, grow crops, and interact with NPCs!

## 🕹️ Controls

- **WASD** or **Arrow Keys** - Move player
- **E** - Interact (talk to NPCs, use doors, harvest crops)
- **I** - Open/Close Inventory
- **1-5** - Quick equip tools (Hoe, Watering Can, Sickle, Axe, Pickaxe)
- **ESC** - Open/Close Menu
- **SPACE** - Continue dialogue

## 🎯 Core Features

### Farming System
- **Till soil** with the Hoe (press 1)
- **Plant seeds** on tilled soil (walk to tilled soil with seeds in inventory)
- **Water crops** daily with Watering Can (press 2)
- **Harvest** when crops are fully grown (press E)
- Crops grow over multiple days and need daily watering
- Different crops for different seasons

### Time & Seasons
- Time passes automatically (1 in-game minute = 100ms real time)
- Day runs from 6:00 AM to 2:00 AM (forced sleep)
- Four seasons: Spring, Summer, Fall, Winter
- Weather system: Sunny, Rainy (auto-waters crops), Storm
- Each season lasts 28 days

### Tools
1. **Hoe** 🔨 - Till farmland to prepare for planting
2. **Watering Can** 💧 - Water crops daily to help them grow
3. **Sickle** 🗡️ - Clear weeds (basic implementation)
4. **Axe** 🪓 - Chop down trees
5. **Pickaxe** ⛏️ - Break rocks

### Crops Available
- **Spring**: Turnip (4 days), Potato (5 days)
- **Summer**: Tomato (7 days, regrows), Corn (7 days)
- **Fall**: Pumpkin (9 days), Wheat (3 days)

### NPCs & Dialogue
- **Anna** - Shopkeeper, sells seeds and buys crops
- **Tom** - Villager, friendly farmer
- NPCs have daily schedules and move around
- Build friendship by talking to them
- Different dialogue based on weather

### Shop System
- Visit Anna's shop in the village (open 9 AM - 5 PM)
- Buy seeds and tools
- Sell harvested crops for money
- Starting money: 500G

### Map System
- **Farm** - Your main farmland (25x19 tiles)
- **House** - Your home (sleep here to end day)
- **Village** - Town center with NPCs
- **Shop** - Anna's shop for buying/selling
- Use doors (🚪) to travel between maps

### Inventory & Economy
- 30 inventory slots
- Starting items: Hoe, Watering Can, Sickle, 10 Turnip Seeds
- Earn money by selling crops
- Buy seeds and tools from shop

### Save System
- Auto-saves when you sleep
- Manual save from menu (ESC)
- Saves to browser localStorage
- Continue from title screen

## 📋 Gameplay Loop

1. **Morning** - Wake up at 6 AM, check weather
2. **Farm Work** - Water crops, plant new seeds, till soil
3. **Exploration** - Visit village, talk to NPCs, shop for seeds
4. **Harvest** - Collect fully grown crops
5. **Sell** - Visit shop to sell crops for money
6. **Expand** - Buy more seeds, clear land with tools
7. **Sleep** - Return home before 2 AM to end day
8. **Repeat** - Crops grow overnight, new day begins

## 🎨 Game Mechanics

### Stamina System
- Each tool use costs stamina
- Hoe/Watering Can: 2 stamina
- Sickle: 3 stamina
- Axe/Pickaxe: 4 stamina
- Fully restored when sleeping

### Crop Growth
- Crops have multiple growth stages
- Must be watered daily to progress
- Rainy weather auto-waters all crops
- Some crops regrow after harvest (tomatoes)
- Wrong season crops won't grow

### NPC Schedules
- NPCs move to different locations based on time
- Anna: Home (6-9 AM), Shop (9-5 PM), Home (5 PM+)
- Tom: Various village locations throughout day

## 🛠️ Technical Details

- Pure vanilla JavaScript (no frameworks)
- HTML5 Canvas for rendering
- Tile-based map system (32x32 pixel tiles)
- LocalStorage for save data
- Modular code architecture

## 📁 Project Structure

```
├── index.html          # Main HTML file
├── styles.css          # All game styles
└── js/
    ├── data.js         # Game data (crops, NPCs, tools)
    ├── utils.js        # Utility functions
    ├── inventory.js    # Inventory system
    ├── time.js         # Time & weather system
    ├── map.js          # Map & world management
    ├── player.js       # Player movement & stats
    ├── farming.js      # Crop growing system
    ├── npc.js          # NPC behavior & schedules
    ├── dialogue.js     # Dialogue system
    ├── shop.js         # Shop & economy
    ├── ui.js           # UI management
    ├── save.js         # Save/Load system
    ├── game.js         # Main game loop
    └── main.js         # Entry point
```

## 🎯 Tips for Players

1. **Start small** - Plant a few crops first to learn the system
2. **Water daily** - Crops won't grow without water
3. **Check seasons** - Only plant crops for current season
4. **Visit shop early** - Buy seeds before they close at 5 PM
5. **Manage stamina** - Don't overwork yourself
6. **Save often** - Use ESC menu to save manually
7. **Rainy days** - Great for clearing land (crops auto-water)
8. **Talk to NPCs** - Build friendships for future features

## 🚀 Future Enhancements (Optional)

- Animal system (chickens, cows)
- Fishing mechanic
- Mining dungeon
- Cooking system
- Festivals and events
- Marriage system
- House upgrades
- More crops and recipes
- Quest system
- Achievements

## 📝 License

Free to use and modify for learning purposes.

Enjoy farming! 🌾
