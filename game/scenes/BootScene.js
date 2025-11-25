/**
 * BootScene - Initial scene that displays loading title and initializes global config
 * Transitions to LoadScene after brief display
 */

export default class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Display loading text
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;
        
        this.add.text(centerX, centerY - 50, '🌾 DemoFarm', {
            fontSize: '48px',
            color: '#f39c12',
            fontFamily: 'Courier New'
        }).setOrigin(0.5);
        
        this.add.text(centerX, centerY + 20, 'Loading...', {
            fontSize: '24px',
            color: '#ffffff',
            fontFamily: 'Courier New'
        }).setOrigin(0.5);
    }

    create() {
        // Initialize global game config
        this.registry.set('gameVersion', '0.1');
        this.registry.set('debugMode', false);
        
        // Start LoadScene after brief delay
        this.time.delayedCall(500, () => {
            this.scene.start('LoadScene');
        });
    }
}
