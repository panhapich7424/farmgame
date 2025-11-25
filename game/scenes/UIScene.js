/**
 * UIScene - Always-on UI overlay scene
 * Manages HUD, inventory, dialogue, shop, and task UIs
 */

import HUD from '../ui/HUD.js';
import InventoryUI from '../ui/InventoryUI.js';
import DialogueUI from '../ui/DialogueUI.js';
import ShopUI from '../ui/ShopUI.js';
import TaskUI from '../ui/TaskUI.js';

export default class UIScene extends Phaser.Scene {
    constructor() {
        super({ key: 'UIScene' });
    }

    create() {
        // Wait for systems to be ready
        this.time.delayedCall(100, () => {
            this.initializeUI();
        });
    }

    initializeUI() {
        const systems = this.registry.get('systems');
        if (!systems) {
            console.error('Systems not ready');
            return;
        }
        
        const gameScene = this.scene.get('GameScene');
        
        // Create UI components
        this.hud = new HUD(this, systems);
        this.inventoryUI = new InventoryUI(this, systems.inventory);
        this.dialogueUI = new DialogueUI(this);
        this.shopUI = new ShopUI(this, systems.shop, systems.inventory);
        this.taskUI = new TaskUI(this, systems.task);
        
        // Listen to game events
        gameScene.events.on('toggleInventory', () => {
            this.inventoryUI.toggle();
        });
        
        gameScene.events.on('showDialogue', (npc) => {
            this.dialogueUI.show(npc);
        });
        
        gameScene.events.on('openShop', (shopId) => {
            this.shopUI.open(shopId);
        });
        
        gameScene.events.on('notification', (message) => {
            this.showNotification(message);
        });
        
        // Update HUD continuously
        this.time.addEvent({
            delay: 100,
            callback: () => this.hud.update(),
            loop: true
        });
    }

    showNotification(message) {
        const notification = this.add.text(400, 100, message, {
            fontSize: '20px',
            color: '#ffffff',
            backgroundColor: '#000000',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setDepth(1000);
        
        this.tweens.add({
            targets: notification,
            alpha: 0,
            y: 50,
            duration: 2000,
            ease: 'Power2',
            onComplete: () => notification.destroy()
        });
    }
}
