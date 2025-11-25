// Inventory System
class Inventory {
    constructor() {
        this.items = {};
        this.maxSlots = 30;
        this.equippedTool = null;
    }

    addItem(itemId, quantity = 1) {
        if (!this.items[itemId]) {
            this.items[itemId] = { id: itemId, quantity: 0 };
        }
        this.items[itemId].quantity += quantity;
        return true;
    }

    removeItem(itemId, quantity = 1) {
        if (!this.items[itemId] || this.items[itemId].quantity < quantity) {
            return false;
        }
        this.items[itemId].quantity -= quantity;
        if (this.items[itemId].quantity <= 0) {
            delete this.items[itemId];
        }
        return true;
    }

    hasItem(itemId, quantity = 1) {
        return this.items[itemId] && this.items[itemId].quantity >= quantity;
    }

    getItemCount(itemId) {
        return this.items[itemId] ? this.items[itemId].quantity : 0;
    }

    equipTool(tool) {
        this.equippedTool = tool;
    }

    getEquippedTool() {
        return this.equippedTool;
    }

    getAllItems() {
        return Object.values(this.items);
    }
}
