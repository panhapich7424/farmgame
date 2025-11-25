// Shop System
class ShopSystem {
    constructor() {
        this.active = false;
        this.currentShop = null;
    }

    open(shopId, player, timeSystem) {
        if (!timeSystem.isShopOpen()) {
            showNotification("Shop is closed!");
            return;
        }

        this.active = true;
        this.currentShop = SHOP_DATA[shopId];
        this.render(player);
    }

    close() {
        this.active = false;
        this.currentShop = null;
        const ui = document.querySelector('.shop-ui');
        if (ui) ui.remove();
    }

    buyItem(item, player) {
        if (player.money < item.price) {
            showNotification("Not enough money!");
            return false;
        }

        player.removeMoney(item.price);
        player.inventory.addItem(item.id, 1);
        showNotification(`Bought ${item.name}!`);
        this.render(player);
        return true;
    }

    sellItem(itemId, player) {
        if (!player.inventory.hasItem(itemId)) {
            return false;
        }

        // Determine sell price
        let sellPrice = 0;
        
        // Check if it's a crop
        for (let cropId in CROPS_DATA) {
            if (itemId === cropId) {
                sellPrice = CROPS_DATA[cropId].sellPrice;
                break;
            }
        }

        if (sellPrice > 0) {
            player.inventory.removeItem(itemId, 1);
            player.addMoney(sellPrice);
            showNotification(`Sold for ${sellPrice}G!`);
            this.render(player);
            return true;
        }

        return false;
    }

    render(player) {
        const existing = document.querySelector('.shop-ui');
        if (existing) existing.remove();

        const overlay = document.getElementById('ui-overlay');
        const ui = document.createElement('div');
        ui.className = 'shop-ui';
        
        let itemsHTML = '';
        for (let item of this.currentShop.items) {
            itemsHTML += `
                <div class="item-row">
                    <div class="item-info">
                        <div class="item-name">${item.emoji} ${item.name}</div>
                        <div class="item-desc">Price: ${item.price}G</div>
                    </div>
                    <div class="item-actions">
                        <button onclick="game.shop.buyItem(${JSON.stringify(item).replace(/"/g, '&quot;')}, game.player)">
                            Buy
                        </button>
                    </div>
                </div>
            `;
        }

        // Add sell section for crops
        let sellHTML = '<div style="margin-top: 20px; border-top: 2px solid #fff; padding-top: 20px;">';
        sellHTML += '<div class="ui-title" style="font-size: 18px;">Sell Items</div>';
        
        const items = player.inventory.getAllItems();
        for (let item of items) {
            // Check if it's a sellable crop
            let cropData = null;
            for (let cropId in CROPS_DATA) {
                if (item.id === cropId) {
                    cropData = CROPS_DATA[cropId];
                    break;
                }
            }

            if (cropData) {
                sellHTML += `
                    <div class="item-row">
                        <div class="item-info">
                            <div class="item-name">${cropData.emoji} ${cropData.name} x${item.quantity}</div>
                            <div class="item-desc">Sell for: ${cropData.sellPrice}G each</div>
                        </div>
                        <div class="item-actions">
                            <button onclick="game.shop.sellItem('${item.id}', game.player)">
                                Sell
                            </button>
                        </div>
                    </div>
                `;
            }
        }
        sellHTML += '</div>';

        ui.innerHTML = `
            <button class="ui-close" onclick="game.shop.close()">✕</button>
            <div class="ui-title">${this.currentShop.name}</div>
            <div class="hud-row" style="margin-bottom: 20px;">
                <span>💰 ${player.money}G</span>
            </div>
            <div class="shop-items">
                ${itemsHTML}
                ${sellHTML}
            </div>
        `;
        
        overlay.appendChild(ui);
    }

    isActive() {
        return this.active;
    }
}
