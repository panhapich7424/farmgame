// UI System
class UISystem {
    constructor() {
        this.menuActive = false;
        this.inventoryActive = false;
    }

    updateHUD(player, timeSystem) {
        document.getElementById('time-display').textContent = timeSystem.getTimeString();
        document.getElementById('day-display').textContent = timeSystem.getDayString();
        document.getElementById('weather-display').textContent = 
            `${timeSystem.getWeatherEmoji()} ${timeSystem.weather}`;
        document.getElementById('money-display').textContent = `💰 ${player.money}G`;
        document.getElementById('stamina-display').textContent = 
            `⚡ ${player.stamina}/${player.maxStamina}`;
        
        const tool = player.inventory.getEquippedTool();
        if (tool && TOOLS_DATA[tool]) {
            document.getElementById('equipped-tool').textContent = 
                `${TOOLS_DATA[tool].emoji} ${TOOLS_DATA[tool].name}`;
        } else {
            document.getElementById('equipped-tool').textContent = '🖐️ Hand';
        }
    }

    openInventory(player) {
        this.inventoryActive = true;
        this.renderInventory(player);
    }

    closeInventory() {
        this.inventoryActive = false;
        const ui = document.querySelector('.inventory-ui');
        if (ui) ui.remove();
    }

    renderInventory(player) {
        const existing = document.querySelector('.inventory-ui');
        if (existing) existing.remove();

        const overlay = document.getElementById('ui-overlay');
        const ui = document.createElement('div');
        ui.className = 'inventory-ui';
        
        let itemsHTML = '';
        const items = player.inventory.getAllItems();
        
        // Add tools
        for (let toolId in TOOLS_DATA) {
            if (player.inventory.hasItem(toolId)) {
                const tool = TOOLS_DATA[toolId];
                const equipped = player.inventory.getEquippedTool() === toolId;
                itemsHTML += `
                    <div class="item-row">
                        <div class="item-info">
                            <div class="item-name">${tool.emoji} ${tool.name} ${equipped ? '(Equipped)' : ''}</div>
                            <div class="item-desc">Stamina cost: ${tool.staminaCost}</div>
                        </div>
                        <div class="item-actions">
                            <button onclick="game.equipTool('${toolId}')" ${equipped ? 'disabled' : ''}>
                                Equip
                            </button>
                        </div>
                    </div>
                `;
            }
        }

        // Add seeds and crops
        for (let item of items) {
            if (TOOLS_DATA[item.id]) continue; // Skip tools, already shown
            
            let itemName = item.id;
            let emoji = '📦';
            
            // Check if it's seeds
            if (item.id.includes('_seeds')) {
                const cropType = item.id.replace('_seeds', '');
                if (CROPS_DATA[cropType]) {
                    itemName = CROPS_DATA[cropType].name + ' Seeds';
                    emoji = '🌱';
                }
            }
            // Check if it's a crop
            else if (CROPS_DATA[item.id]) {
                itemName = CROPS_DATA[item.id].name;
                emoji = CROPS_DATA[item.id].emoji;
            }

            itemsHTML += `
                <div class="item-row">
                    <div class="item-info">
                        <div class="item-name">${emoji} ${itemName} x${item.quantity}</div>
                    </div>
                </div>
            `;
        }

        ui.innerHTML = `
            <button class="ui-close" onclick="game.ui.closeInventory()">✕</button>
            <div class="ui-title">Inventory</div>
            <div class="inventory-items">
                ${itemsHTML || '<p style="text-align: center; color: #aaa;">Empty</p>'}
            </div>
        `;
        
        overlay.appendChild(ui);
    }

    openMenu() {
        this.menuActive = true;
        this.renderMenu();
    }

    closeMenu() {
        this.menuActive = false;
        const ui = document.querySelector('.menu-ui');
        if (ui) ui.remove();
    }

    renderMenu() {
        const existing = document.querySelector('.menu-ui');
        if (existing) existing.remove();

        const overlay = document.getElementById('ui-overlay');
        const ui = document.createElement('div');
        ui.className = 'menu-ui';
        
        ui.innerHTML = `
            <button class="ui-close" onclick="game.ui.closeMenu()">✕</button>
            <div class="ui-title">Menu</div>
            <div style="text-align: center;">
                <button class="item-actions" style="margin: 10px; padding: 15px 30px;" onclick="game.ui.closeMenu(); game.ui.openInventory(game.player)">
                    📦 Inventory
                </button>
                <button class="item-actions" style="margin: 10px; padding: 15px 30px;" onclick="game.saveGame()">
                    💾 Save Game
                </button>
                <button class="item-actions" style="margin: 10px; padding: 15px 30px;" onclick="game.ui.closeMenu()">
                    ↩️ Resume
                </button>
            </div>
        `;
        
        overlay.appendChild(ui);
    }

    isAnyUIActive() {
        return this.menuActive || this.inventoryActive;
    }
}
