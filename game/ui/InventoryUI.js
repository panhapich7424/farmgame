/**
 * InventoryUI - Toggleable inventory overlay
 * Shows all items with quantities and equip buttons
 */

export default class InventoryUI {
    constructor(scene, inventorySystem) {
        this.scene = scene;
        this.inventorySystem = inventorySystem;
        this.visible = false;
        
        this.createUI();
        this.hide();
    }

    createUI() {
        const centerX = 400;
        const centerY = 300;
        
        // Background
        this.background = this.scene.add.rectangle(centerX, centerY, 600, 500, 0x000000, 0.95)
            .setDepth(200)
            .setInteractive();
        
        // Title
        this.title = this.scene.add.text(centerX, centerY - 220, 'Inventory', {
            fontSize: '32px',
            color: '#f39c12',
            fontFamily: 'Courier New'
        }).setOrigin(0.5).setDepth(201);
        
        // Close button
        this.closeButton = this.scene.add.text(centerX + 270, centerY - 230, '✕', {
            fontSize: '24px',
            color: '#ffffff',
            fontFamily: 'Courier New'
        }).setOrigin(0.5).setDepth(201).setInteractive();
        
        this.closeButton.on('pointerdown', () => this.hide());
        this.closeButton.on('pointerover', () => this.closeButton.setColor('#ff0000'));
        this.closeButton.on('pointerout', () => this.closeButton.setColor('#ffffff'));
        
        // Item list container
        this.itemTexts = [];
        this.itemButtons = [];
    }

    toggle() {
        if (this.visible) {
            this.hide();
        } else {
            this.show();
        }
    }

    show() {
        this.visible = true;
        this.background.setVisible(true);
        this.title.setVisible(true);
        this.closeButton.setVisible(true);
        
        this.renderItems();
    }

    hide() {
        this.visible = false;
        this.background.setVisible(false);
        this.title.setVisible(false);
        this.closeButton.setVisible(false);
        
        this.clearItems();
    }

    renderItems() {
        this.clearItems();
        
        const items = this.inventorySystem.getAllItems();
        const startY = 100;
        const itemHeight = 40;
        
        items.forEach((item, index) => {
            const y = startY + index * itemHeight;
            const emoji = this.inventorySystem.getItemEmoji(item.id);
            const name = this.inventorySystem.getItemName(item.id);
            const equipped = this.inventorySystem.getEquippedItem() === item.id;
            
            // Item text
            const itemText = this.scene.add.text(150, y, `${emoji} ${name} x${item.quantity}`, {
                fontSize: '18px',
                color: equipped ? '#f39c12' : '#ffffff',
                fontFamily: 'Courier New'
            }).setDepth(201);
            
            this.itemTexts.push(itemText);
            
            // Equip button (for tools and seeds)
            if (this.isEquippable(item.id)) {
                const buttonText = equipped ? 'Equipped' : 'Equip';
                const button = this.scene.add.text(550, y, buttonText, {
                    fontSize: '16px',
                    color: equipped ? '#aaaaaa' : '#27ae60',
                    fontFamily: 'Courier New',
                    backgroundColor: equipped ? '#555555' : '#000000',
                    padding: { x: 10, y: 5 }
                }).setDepth(201).setInteractive();
                
                if (!equipped) {
                    button.on('pointerdown', () => {
                        this.inventorySystem.equipItem(item.id);
                        this.renderItems(); // Refresh
                    });
                    button.on('pointerover', () => button.setColor('#ffffff'));
                    button.on('pointerout', () => button.setColor('#27ae60'));
                }
                
                this.itemButtons.push(button);
            }
        });
        
        if (items.length === 0) {
            const emptyText = this.scene.add.text(400, 300, 'Inventory is empty', {
                fontSize: '18px',
                color: '#aaaaaa',
                fontFamily: 'Courier New'
            }).setOrigin(0.5).setDepth(201);
            
            this.itemTexts.push(emptyText);
        }
    }

    clearItems() {
        this.itemTexts.forEach(text => text.destroy());
        this.itemButtons.forEach(button => button.destroy());
        this.itemTexts = [];
        this.itemButtons = [];
    }

    isEquippable(itemId) {
        // Tools and seeds are equippable
        return itemId.includes('hoe') || 
               itemId.includes('water') || 
               itemId.includes('sickle') || 
               itemId.includes('axe') || 
               itemId.includes('pickaxe') ||
               itemId.includes('seed_');
    }
}
