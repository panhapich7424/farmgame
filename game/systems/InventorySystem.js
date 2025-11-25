/**
 * InventorySystem - Manages player inventory with stackable items
 * API: addItem, removeItem, hasItem, equipItem
 */

export default class InventorySystem {
    constructor(scene, gameData) {
        this.scene = scene;
        this.gameData = gameData;
        
        // Inventory slots
        this.maxSlots = 30;
        this.items = new Map(); // itemId -> quantity
        
        // Equipped item
        this.equippedItem = null;
        
        // Give starting items
        this.addItem('hoe', 1);
        this.addItem('wateringCan', 1);
        this.addItem('seed_turnip', 10);
        this.equipItem('hoe');
    }

    addItem(itemId, quantity = 1) {
        const current = this.items.get(itemId) || 0;
        this.items.set(itemId, current + quantity);
        return true;
    }

    removeItem(itemId, quantity = 1) {
        const current = this.items.get(itemId) || 0;
        if (current < quantity) return false;
        
        const newAmount = current - quantity;
        if (newAmount <= 0) {
            this.items.delete(itemId);
        } else {
            this.items.set(itemId, newAmount);
        }
        
        return true;
    }

    hasItem(itemId, quantity = 1) {
        const current = this.items.get(itemId) || 0;
        return current >= quantity;
    }

    getItemCount(itemId) {
        return this.items.get(itemId) || 0;
    }

    equipItem(itemId) {
        if (this.hasItem(itemId)) {
            this.equippedItem = itemId;
            this.scene.events.emit('itemEquipped', itemId);
            return true;
        }
        return false;
    }

    getEquippedItem() {
        return this.equippedItem;
    }

    getAllItems() {
        const items = [];
        this.items.forEach((quantity, itemId) => {
            items.push({ id: itemId, quantity });
        });
        return items;
    }

    getItemName(itemId) {
        // Check if it's a tool
        const tools = {
            'hoe': 'Hoe',
            'wateringCan': 'Watering Can',
            'sickle': 'Sickle',
            'axe': 'Axe',
            'pickaxe': 'Pickaxe'
        };
        
        if (tools[itemId]) return tools[itemId];
        
        // Check game data items
        if (this.gameData.items[itemId]) {
            return this.gameData.items[itemId].name;
        }
        
        // Check crops
        if (this.gameData.crops[itemId]) {
            return this.gameData.crops[itemId].name;
        }
        
        return itemId;
    }

    getItemEmoji(itemId) {
        const emojis = {
            'hoe': '🔨',
            'wateringCan': '💧',
            'sickle': '🗡️',
            'axe': '🪓',
            'pickaxe': '⛏️',
            'seed_turnip': '🌱',
            'turnip': '🥕',
            'potato': '🥔',
            'tomato': '🍅',
            'corn': '🌽'
        };
        
        return emojis[itemId] || '📦';
    }

    exportSave() {
        const data = {};
        this.items.forEach((quantity, itemId) => {
            data[itemId] = quantity;
        });
        return {
            items: data,
            equipped: this.equippedItem
        };
    }

    loadFromSave(data) {
        if (!data) return;
        
        this.items.clear();
        if (data.items) {
            Object.entries(data.items).forEach(([itemId, quantity]) => {
                this.items.set(itemId, quantity);
            });
        }
        
        this.equippedItem = data.equipped || null;
    }
}
