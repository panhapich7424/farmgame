/**
 * ShopSystem - Manages shop interactions, buying and selling items
 * Integrates with InventorySystem and PlayerSystem for transactions
 */

export default class ShopSystem {
    constructor(scene, gameData, inventorySystem) {
        this.scene = scene;
        this.gameData = gameData;
        this.inventorySystem = inventorySystem;
    }

    getShopData(shopId) {
        return this.gameData.shops[shopId];
    }

    getShopItems(shopId) {
        const shop = this.getShopData(shopId);
        if (!shop) return [];
        
        return shop.items.map(itemId => {
            const itemData = this.gameData.items[itemId];
            return {
                id: itemId,
                name: itemData.name,
                type: itemData.type,
                buyPrice: itemData.buyPrice,
                sellPrice: itemData.sellPrice,
                icon: itemData.icon
            };
        });
    }

    buyItem(itemId, quantity = 1) {
        const itemData = this.gameData.items[itemId];
        if (!itemData) return { success: false, message: 'Item not found' };
        
        const totalCost = itemData.buyPrice * quantity;
        const player = this.scene.playerSystem;
        
        if (player.money < totalCost) {
            return { success: false, message: 'Not enough money!' };
        }
        
        player.removeMoney(totalCost);
        this.inventorySystem.addItem(itemId, quantity);
        
        return { success: true, message: `Bought ${itemData.name} x${quantity}` };
    }

    sellItem(itemId, quantity = 1) {
        if (!this.inventorySystem.hasItem(itemId, quantity)) {
            return { success: false, message: 'Not enough items!' };
        }
        
        // Determine sell price
        let sellPrice = 0;
        
        // Check if it's a crop
        const cropData = this.gameData.crops[itemId];
        if (cropData) {
            sellPrice = cropData.sellPrice;
        } else {
            const itemData = this.gameData.items[itemId];
            if (itemData) {
                sellPrice = itemData.sellPrice;
            }
        }
        
        if (sellPrice <= 0) {
            return { success: false, message: 'Cannot sell this item' };
        }
        
        const totalValue = sellPrice * quantity;
        this.inventorySystem.removeItem(itemId, quantity);
        this.scene.playerSystem.addMoney(totalValue);
        
        return { success: true, message: `Sold for ${totalValue}G` };
    }

    getSellableItems() {
        const items = [];
        const allItems = this.inventorySystem.getAllItems();
        
        allItems.forEach(item => {
            // Check if it's a crop
            const cropData = this.gameData.crops[item.id];
            if (cropData && cropData.sellPrice > 0) {
                items.push({
                    id: item.id,
                    name: cropData.name,
                    quantity: item.quantity,
                    sellPrice: cropData.sellPrice
                });
            }
        });
        
        return items;
    }
}
