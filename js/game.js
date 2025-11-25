// Main Game Class
class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.player = new Player(400, 300);
        this.mapManager = new MapManager();
        this.timeSystem = new TimeSystem();
        this.farmingSystem = new FarmingSystem();
        this.npcManager = new NPCManager();
        this.dialogue = new DialogueSystem();
        this.shop = new ShopSystem();
        this.ui = new UISystem();
        this.saveSystem = new SaveSystem();
        
        this.keys = {};
        this.running = false;
        this.lastFrameTime = Date.now();
        
        this.setupInput();
    }

    setupInput() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;
            
            // Handle special keys
            if (e.key === ' ' && this.dialogue.isActive()) {
                e.preventDefault();
                this.dialogue.hide();
            }
            
            if (e.key.toLowerCase() === 'e' && !this.ui.isAnyUIActive() && !this.dialogue.isActive()) {
                e.preventDefault();
                this.handleInteraction();
            }
            
            if (e.key.toLowerCase() === 'i' && !this.dialogue.isActive() && !this.shop.isActive()) {
                e.preventDefault();
                if (this.ui.inventoryActive) {
                    this.ui.closeInventory();
                } else {
                    this.ui.openInventory(this.player);
                }
            }
            
            if (e.key === 'Escape') {
                e.preventDefault();
                if (this.dialogue.isActive()) {
                    this.dialogue.hide();
                } else if (this.shop.isActive()) {
                    this.shop.close();
                } else if (this.ui.inventoryActive) {
                    this.ui.closeInventory();
                } else if (this.ui.menuActive) {
                    this.ui.closeMenu();
                } else {
                    this.ui.openMenu();
                }
            }

            // Tool switching (1-5 keys)
            if (e.key >= '1' && e.key <= '5') {
                const tools = ['hoe', 'wateringCan', 'sickle', 'axe', 'pickaxe'];
                const toolIndex = parseInt(e.key) - 1;
                if (tools[toolIndex] && this.player.inventory.hasItem(tools[toolIndex])) {
                    this.equipTool(tools[toolIndex]);
                }
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });
    }

    handleInteraction() {
        const tile = this.player.getTileInFront();
        const currentMap = this.mapManager.currentMap;
        
        // Check for door
        const door = currentMap.checkDoor(tile.tx, tile.ty);
        if (door) {
            const newPos = this.mapManager.switchMap(door.targetMap, door.targetX * TILE_SIZE, door.targetY * TILE_SIZE);
            if (newPos) {
                this.player.x = newPos.x;
                this.player.y = newPos.y;
                showNotification(`Entered ${door.targetMap}`);
            }
            return;
        }

        // Check for NPC
        const npc = this.npcManager.checkInteraction(currentMap.name, this.player.x, this.player.y);
        if (npc) {
            // Check if in shop and NPC is shopkeeper
            if (currentMap.name === 'shop' && npc.id === 'anna') {
                this.shop.open('shop', this.player, this.timeSystem);
            } else {
                const context = this.timeSystem.weather === 'rainy' ? 'rainy' : 'default';
                this.dialogue.show(npc, context);
                npc.increaseFriendship(1);
            }
            return;
        }

        // Use tool or harvest
        this.useTool(tile.tx, tile.ty);
    }

    useTool(tx, ty) {
        const tool = this.player.inventory.getEquippedTool();
        const currentMap = this.mapManager.currentMap;
        
        // Check for harvest first (no tool needed)
        const crop = this.farmingSystem.getCrop(currentMap, tx, ty);
        if (crop && crop.harvestable) {
            const cropType = this.farmingSystem.harvestCrop(currentMap, tx, ty);
            if (cropType) {
                this.player.inventory.addItem(cropType, 1);
                showNotification(`Harvested ${CROPS_DATA[cropType].name}!`);
            }
            return;
        }

        if (!tool) return;

        const toolData = TOOLS_DATA[tool];
        if (!toolData) return;

        if (this.player.stamina < toolData.staminaCost) {
            showNotification("Not enough stamina!");
            return;
        }

        let success = false;

        switch(tool) {
            case 'hoe':
                success = this.farmingSystem.tillSoil(currentMap, tx, ty);
                if (success) showNotification("Tilled soil");
                break;
                
            case 'wateringCan':
                success = this.farmingSystem.waterSoil(currentMap, tx, ty);
                if (success) showNotification("Watered soil");
                break;
                
            case 'sickle':
                // Could clear weeds here
                break;
                
            case 'axe':
                if (currentMap.getTile(tx, ty) === TILE_TYPES.WOOD) {
                    currentMap.setTile(tx, ty, TILE_TYPES.GRASS);
                    success = true;
                    showNotification("Chopped tree");
                }
                break;
                
            case 'pickaxe':
                if (currentMap.getTile(tx, ty) === TILE_TYPES.STONE) {
                    currentMap.setTile(tx, ty, TILE_TYPES.GRASS);
                    success = true;
                    showNotification("Broke rock");
                }
                break;
        }

        // Check for planting seeds
        const tile = currentMap.getTile(tx, ty);
        if (tile === TILE_TYPES.TILLED || tile === TILE_TYPES.WATERED) {
            // Check inventory for seeds
            for (let itemId in this.player.inventory.items) {
                if (itemId.includes('_seeds')) {
                    const cropType = itemId.replace('_seeds', '');
                    if (CROPS_DATA[cropType]) {
                        // Check season
                        if (CROPS_DATA[cropType].season !== this.timeSystem.getCurrentSeason()) {
                            showNotification(`Wrong season for ${CROPS_DATA[cropType].name}!`);
                            return;
                        }
                        
                        if (this.farmingSystem.plantSeed(currentMap, tx, ty, cropType)) {
                            this.player.inventory.removeItem(itemId, 1);
                            showNotification(`Planted ${CROPS_DATA[cropType].name}!`);
                            success = true;
                        }
                        return;
                    }
                }
            }
        }

        if (success) {
            this.player.useStamina(toolData.staminaCost);
        }
    }

    equipTool(toolId) {
        if (this.player.inventory.hasItem(toolId)) {
            this.player.inventory.equipTool(toolId);
            showNotification(`Equipped ${TOOLS_DATA[toolId].name}`);
            if (this.ui.inventoryActive) {
                this.ui.renderInventory(this.player);
            }
        }
    }

    update() {
        // Update time
        const timeEvent = this.timeSystem.update();
        if (timeEvent === 'sleep') {
            this.endDay();
        }

        // Update NPCs
        this.npcManager.update(this.timeSystem.hour);

        // Handle movement (only if no UI is active)
        if (!this.ui.isAnyUIActive() && !this.dialogue.isActive() && !this.shop.isActive()) {
            this.player.moving = false;
            
            if (this.keys['w'] || this.keys['arrowup']) {
                this.player.move(0, -1, this.mapManager.currentMap);
            }
            if (this.keys['s'] || this.keys['arrowdown']) {
                this.player.move(0, 1, this.mapManager.currentMap);
            }
            if (this.keys['a'] || this.keys['arrowleft']) {
                this.player.move(-1, 0, this.mapManager.currentMap);
            }
            if (this.keys['d'] || this.keys['arrowright']) {
                this.player.move(1, 0, this.mapManager.currentMap);
            }
        }

        // Update UI
        this.ui.updateHUD(this.player, this.timeSystem);
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw map
        this.mapManager.currentMap.draw(this.ctx);
        
        // Draw crops
        this.farmingSystem.draw(this.ctx, this.mapManager.currentMap);
        
        // Draw NPCs
        this.npcManager.draw(this.ctx, this.mapManager.currentMap.name);
        
        // Draw player
        this.player.draw(this.ctx);
        
        // Draw controls hint
        if (!this.dialogue.isActive() && !this.shop.isActive()) {
            drawText(this.ctx, "WASD/Arrows: Move | E: Interact | I: Inventory | 1-5: Tools | ESC: Menu", 
                10, this.canvas.height - 10, 12, "#fff");
        }
    }

    endDay() {
        showNotification("Going to sleep...");
        
        // Advance crops
        this.farmingSystem.advanceDay(this.timeSystem.weather);
        
        // Restore stamina
        this.player.restoreStamina(this.player.maxStamina);
        
        // Advance to next day
        this.timeSystem.advanceDay();
        
        // Auto-save
        this.saveGame();
        
        showNotification("New day begins!");
    }

    saveGame() {
        this.saveSystem.saveGame(this);
    }

    loadGame() {
        return this.saveSystem.loadGame(this);
    }

    gameLoop() {
        if (!this.running) return;
        
        this.update();
        this.draw();
        
        requestAnimationFrame(() => this.gameLoop());
    }

    start() {
        this.running = true;
        this.gameLoop();
    }

    stop() {
        this.running = false;
    }
}
