/**
 * GameScene - Main game world scene
 * Handles tilemap, player, NPCs, farming tiles, and core game loop
 */

import PlayerSystem from '../systems/PlayerSystem.js';
import InputSystem from '../systems/InputSystem.js';
import TimeSystem from '../systems/TimeSystem.js';
import FarmingSystem from '../systems/FarmingSystem.js';
import InventorySystem from '../systems/InventorySystem.js';
import NPCSystem from '../systems/NPCSystem.js';
import ShopSystem from '../systems/ShopSystem.js';
import TaskSystem from '../systems/TaskSystem.js';
import SaveSystem from '../systems/SaveSystem.js';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        const gameData = this.game.gameData;
        
        // Initialize systems
        this.inputSystem = new InputSystem(this);
        this.inventorySystem = new InventorySystem(this, gameData);
        this.timeSystem = new TimeSystem(this, gameData);
        this.farmingSystem = new FarmingSystem(this, gameData);
        this.npcSystem = new NPCSystem(this, gameData);
        this.shopSystem = new ShopSystem(this, gameData, this.inventorySystem);
        this.taskSystem = new TaskSystem(this, gameData);
        this.saveSystem = new SaveSystem(this);
        
        // Create world
        this.createWorld(gameData);
        
        // Create player
        const spawn = gameData.maps.farm.spawn;
        this.playerSystem = new PlayerSystem(this, spawn.x, spawn.y, gameData);
        
        // Load save data if exists
        this.loadGame();
        
        // Setup interactions
        this.setupInteractions();
        
        // Setup time events
        this.setupTimeEvents();
        
        // Expose systems to UIScene
        this.registry.set('systems', {
            player: this.playerSystem,
            inventory: this.inventorySystem,
            time: this.timeSystem,
            farming: this.farmingSystem,
            npc: this.npcSystem,
            shop: this.shopSystem,
            task: this.taskSystem,
            save: this.saveSystem
        });
    }

    createWorld(gameData) {
        const mapData = gameData.maps.farm;
        const tileSize = mapData.tileSize;
        
        // Create simple tilemap with farmable tiles
        this.farmTiles = this.add.group();
        
        // Create a grid of tiles
        for (let y = 0; y < mapData.height; y++) {
            for (let x = 0; x < mapData.width; x++) {
                const px = x * tileSize;
                const py = y * tileSize;
                
                // Determine tile type (farmable area in center)
                let color = 0x2d5016; // grass
                let farmable = false;
                
                if (x > 10 && x < 40 && y > 10 && y < 30) {
                    color = 0x8b7355; // farmland
                    farmable = true;
                }
                
                const tile = this.add.rectangle(px, py, tileSize, tileSize, color, 1);
                tile.setOrigin(0, 0);
                tile.setData('farmable', farmable);
                tile.setData('tileX', x);
                tile.setData('tileY', y);
                
                if (farmable) {
                    this.farmTiles.add(tile);
                }
            }
        }
        
        // Add some decorative elements
        this.add.text(200, 100, '🏠 House', { fontSize: '24px' });
        this.add.text(600, 100, '🏪 Shop', { fontSize: '24px' });
        
        // Create shop interaction zone
        this.shopZone = this.add.rectangle(600, 130, 80, 80, 0x000000, 0);
        this.physics.add.existing(this.shopZone);
        this.shopZone.body.setImmovable(true);
        this.shopZone.setData('type', 'shop');
        this.shopZone.setData('shopId', 'general');
    }

    setupInteractions() {
        // Listen for interact key
        this.inputSystem.on('interact', () => {
            this.handleInteraction();
        });
        
        // Listen for inventory key
        this.inputSystem.on('inventory', () => {
            this.events.emit('toggleInventory');
        });
        
        // Listen for save key
        this.inputSystem.on('save', () => {
            this.saveGame();
        });
    }

    setupTimeEvents() {
        // Listen for new day
        this.timeSystem.on('newDay', (day, weather) => {
            this.farmingSystem.processNewDay(weather);
            this.npcSystem.updateSchedules(this.timeSystem.getCurrentTime());
            this.saveGame(); // Auto-save on new day
        });
        
        // Listen for new hour
        this.timeSystem.on('newHour', (hour) => {
            this.npcSystem.updateSchedules(this.timeSystem.getCurrentTime());
        });
    }

    handleInteraction() {
        const player = this.playerSystem.player;
        const facing = this.playerSystem.getFacingTile();
        
        // Check for NPC interaction
        const npc = this.npcSystem.checkInteraction(player.x, player.y);
        if (npc) {
            this.events.emit('showDialogue', npc);
            return;
        }
        
        // Check for shop interaction
        if (this.physics.overlap(player, this.shopZone)) {
            const shopId = this.shopZone.getData('shopId');
            if (this.timeSystem.isShopOpen(shopId)) {
                this.events.emit('openShop', shopId);
            } else {
                this.events.emit('notification', 'Shop is closed!');
            }
            return;
        }
        
        // Check for farming interaction
        const equippedItem = this.inventorySystem.getEquippedItem();
        
        if (equippedItem === 'hoe') {
            if (this.farmingSystem.hoeAt(facing.x, facing.y)) {
                this.playerSystem.useStamina(2);
                this.events.emit('notification', 'Tilled soil');
            }
        } else if (equippedItem === 'wateringCan') {
            if (this.farmingSystem.waterAt(facing.x, facing.y)) {
                this.playerSystem.useStamina(2);
                this.events.emit('notification', 'Watered soil');
            }
        } else if (equippedItem && equippedItem.startsWith('seed_')) {
            const cropId = equippedItem.replace('seed_', '');
            if (this.farmingSystem.plantSeed(cropId, facing.x, facing.y)) {
                this.inventorySystem.removeItem(equippedItem, 1);
                this.events.emit('notification', `Planted ${cropId}!`);
            }
        } else {
            // Try to harvest
            const harvested = this.farmingSystem.harvestAt(facing.x, facing.y);
            if (harvested) {
                this.inventorySystem.addItem(harvested.cropId, harvested.quantity);
                this.events.emit('notification', `Harvested ${harvested.cropId}!`);
                this.taskSystem.checkProgress('harvest', harvested.cropId, harvested.quantity);
            }
        }
    }

    saveGame() {
        const saveData = {
            player: this.playerSystem.exportSave(),
            inventory: this.inventorySystem.exportSave(),
            time: this.timeSystem.exportSave(),
            farming: this.farmingSystem.exportSave(),
            npcs: this.npcSystem.exportSave(),
            tasks: this.taskSystem.exportSave()
        };
        
        this.saveSystem.save(saveData);
        this.events.emit('notification', 'Game saved!');
    }

    loadGame() {
        const saveData = this.saveSystem.load();
        if (saveData) {
            this.playerSystem.loadFromSave(saveData.player);
            this.inventorySystem.loadFromSave(saveData.inventory);
            this.timeSystem.loadFromSave(saveData.time);
            this.farmingSystem.loadFromSave(saveData.farming);
            this.npcSystem.loadFromSave(saveData.npcs);
            this.taskSystem.loadFromSave(saveData.tasks);
            this.events.emit('notification', 'Game loaded!');
        }
    }

    update(time, delta) {
        this.inputSystem.update();
        this.playerSystem.update(delta);
        this.timeSystem.update(delta);
        this.farmingSystem.update(delta);
        this.npcSystem.update(delta);
    }
}
