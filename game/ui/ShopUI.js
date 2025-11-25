/**
 * ShopUI - Shop interface for buying and selling items
 * Shows available items with prices and player's sellable items
 */

export default class ShopUI {
    constructor(scene, shopSystem, inventorySystem) {
        this.scene = scene;
        this.shopSystem = shopSystem;
        this.inventorySystem = inventorySystem;
        this.visible = false;
        this.currentShopId = null;
        
        this.createUI();
        this.hide();
    }

    createUI() {
        const centerX = 400;
        const centerY = 300;
        
        // Background
        this.background = this.scene.add.rectangle(centerX, centerY, 700, 550, 0x000000, 0.95)
            .setDepth(200)
            .setInteractive();
        
        // Title
        this.title = this.scene.add.text(centerX, centerY - 250, 'Shop', {
            fontSize: '32px',
            color: '#f39c12',
            fontFamily: 'Courier New'
        }).setOrigin(0.5).setDepth(201);
        
        // Close button
        this.closeButton = this.scene.add.text(centerX + 320, centerY - 260, '✕', {
            fontSize: '24px',
            color: '#ffffff',
            fontFamily: 'Courier New'
        }).setOrigin(0.5).setDepth(201).setInteractive();
        
        this.closeButton.on('pointerdown', () => this.hide());
        this.closeButton.on('pointerover', () => this.closeButton.setColor('#ff0000'));
        this.closeButton.on('pointerout', () => this.closeButton.setColor('#ffffff'));
        
        // Money display
        this.moneyText = this.scene.add.text(centerX, centerY - 210, '💰 500G', {
            fontSize: '20px',
            color: '#f39c12',
            fontFamily: 'Courier New'
        }).setOrigin(0.5).setDepth(201);
        
        // Section titles
        this.buyTitle = this.scene.add.text(centerX - 300, centerY - 170, 'Buy Items', {
            fontSize: '20px',
            color: '#27ae60',
            fontFamily: 'Courier New'
        }).setDepth(201);
        
        this.sellTitle = this.scene.add.text(centerX - 300, centerY + 20, 'Sell Items', {
            fontSize: '20px',
            color: '#e67e22',
            fontFamily: 'Courier New'
        }).setDepth(201);
        
        // Item containers
        this.buyItems = [];
        this.sellItems = [];
    }

    open(shopId) {
        this.visible = true;
        this.currentShopId = shopId;
        
        this.background.setVisible(true);
        this.title.setVisible(true);
        this.closeButton.setVisible(true);
        this.moneyText.setVisible(true);
        this.buyTitle.setVisible(true);
        this.sellTitle.setVisible(true);
        
        this.renderShop();
    }

    hide() {
        this.visible = false;
        this.currentShopId = null;
        
        this.background.setVisible(false);
        this.title.setVisible(false);
        this.closeButton.setVisible(false);
        this.moneyText.setVisible(false);
        this.buyTitle.setVisible(false);
        this.sellTitle.setVisible(false);
        
        this.clearItems();
    }

    renderShop() {
        this.clearItems();
        
        const gameScene = this.scene.scene.get('GameScene');
        const player = gameScene.playerSystem;
        
        // Update money display
        this.moneyText.setText(`💰 ${player.money}G`);
        
        // Render buy items
        const shopItems = this.shopSystem.getShopItems(this.currentShopId);
        const buyStartY = 150;
        
        shopItems.forEach((item, index) => {
            const y = buyStartY + index * 35;
            const emoji = this.inventorySystem.getItemEmoji(item.id);
            
            const itemText = this.scene.add.text(120, y, `${emoji} ${item.name} - ${item.buyPrice}G`, {
                fontSize: '16px',
                color: '#ffffff',
                fontFamily: 'Courier New'
            }).setDepth(201);
            
            const buyButton = this.scene.add.text(550, y, 'Buy', {
                fontSize: '16px',
                color: '#27ae60',
                fontFamily: 'Courier New',
                backgroundColor: '#000000',
                padding: { x: 10, y: 3 }
            }).setDepth(201).setInteractive();
            
            buyButton.on('pointerdown', () => {
                const result = this.shopSystem.buyItem(item.id, 1);
                this.scene.scene.get('GameScene').events.emit('notification', result.message);
                this.renderShop(); // Refresh
            });
            buyButton.on('pointerover', () => buyButton.setColor('#ffffff'));
            buyButton.on('pointerout', () => buyButton.setColor('#27ae60'));
            
            this.buyItems.push(itemText, buyButton);
        });
        
        // Render sell items
        const sellableItems = this.shopSystem.getSellableItems();
        const sellStartY = 340;
        
        sellableItems.forEach((item, index) => {
            const y = sellStartY + index * 35;
            const emoji = this.inventorySystem.getItemEmoji(item.id);
            
            const itemText = this.scene.add.text(120, y, `${emoji} ${item.name} x${item.quantity} - ${item.sellPrice}G each`, {
                fontSize: '16px',
                color: '#ffffff',
                fontFamily: 'Courier New'
            }).setDepth(201);
            
            const sellButton = this.scene.add.text(550, y, 'Sell', {
                fontSize: '16px',
                color: '#e67e22',
                fontFamily: 'Courier New',
                backgroundColor: '#000000',
                padding: { x: 10, y: 3 }
            }).setDepth(201).setInteractive();
            
            sellButton.on('pointerdown', () => {
                const result = this.shopSystem.sellItem(item.id, 1);
                this.scene.scene.get('GameScene').events.emit('notification', result.message);
                this.renderShop(); // Refresh
            });
            sellButton.on('pointerover', () => sellButton.setColor('#ffffff'));
            sellButton.on('pointerout', () => sellButton.setColor('#e67e22'));
            
            this.sellItems.push(itemText, sellButton);
        });
        
        if (sellableItems.length === 0) {
            const emptyText = this.scene.add.text(400, sellStartY, 'No items to sell', {
                fontSize: '16px',
                color: '#aaaaaa',
                fontFamily: 'Courier New'
            }).setOrigin(0.5).setDepth(201);
            
            this.sellItems.push(emptyText);
        }
    }

    clearItems() {
        this.buyItems.forEach(item => item.destroy());
        this.sellItems.forEach(item => item.destroy());
        this.buyItems = [];
        this.sellItems = [];
    }
}
