/**
 * HUD - Always-visible heads-up display
 * Shows: time, day, weather, money, stamina, equipped item
 */

export default class HUD {
    constructor(scene, systems) {
        this.scene = scene;
        this.systems = systems;
        
        this.createHUD();
    }

    createHUD() {
        const padding = 10;
        
        // Background panel
        this.panel = this.scene.add.rectangle(0, 0, 800, 80, 0x000000, 0.7)
            .setOrigin(0, 0)
            .setDepth(100);
        
        // Time display
        this.timeText = this.scene.add.text(padding, padding, 'Time: 6:00 AM', {
            fontSize: '16px',
            color: '#ffffff',
            fontFamily: 'Courier New'
        }).setDepth(101);
        
        // Day display
        this.dayText = this.scene.add.text(padding, padding + 20, 'Day: Spring 1', {
            fontSize: '16px',
            color: '#ffffff',
            fontFamily: 'Courier New'
        }).setDepth(101);
        
        // Weather display
        this.weatherText = this.scene.add.text(padding, padding + 40, '☀️ Sunny', {
            fontSize: '16px',
            color: '#ffffff',
            fontFamily: 'Courier New'
        }).setDepth(101);
        
        // Money display
        this.moneyText = this.scene.add.text(300, padding, '💰 500G', {
            fontSize: '18px',
            color: '#f39c12',
            fontFamily: 'Courier New'
        }).setDepth(101);
        
        // Stamina display
        this.staminaText = this.scene.add.text(300, padding + 25, '⚡ 100/100', {
            fontSize: '16px',
            color: '#27ae60',
            fontFamily: 'Courier New'
        }).setDepth(101);
        
        // Equipped item display
        this.equippedText = this.scene.add.text(500, padding, '🔨 Hoe', {
            fontSize: '18px',
            color: '#ffffff',
            fontFamily: 'Courier New'
        }).setDepth(101);
        
        // Controls hint
        this.controlsText = this.scene.add.text(padding, padding + 60, 'WASD: Move | E: Interact | I: Inventory | ESC: Save', {
            fontSize: '12px',
            color: '#aaaaaa',
            fontFamily: 'Courier New'
        }).setDepth(101);
    }

    update() {
        const { time, player, inventory } = this.systems;
        
        // Update time
        this.timeText.setText(`Time: ${time.getTimeString()}`);
        this.dayText.setText(`Day: ${time.getDayString()}`);
        this.weatherText.setText(`${time.getWeatherEmoji()} ${time.weather}`);
        
        // Update money
        this.moneyText.setText(`💰 ${player.money}G`);
        
        // Update stamina
        const staminaPercent = (player.stamina / player.maxStamina) * 100;
        let staminaColor = '#27ae60';
        if (staminaPercent < 30) staminaColor = '#e74c3c';
        else if (staminaPercent < 60) staminaColor = '#f39c12';
        
        this.staminaText.setText(`⚡ ${player.stamina}/${player.maxStamina}`);
        this.staminaText.setColor(staminaColor);
        
        // Update equipped item
        const equipped = inventory.getEquippedItem();
        if (equipped) {
            const emoji = inventory.getItemEmoji(equipped);
            const name = inventory.getItemName(equipped);
            this.equippedText.setText(`${emoji} ${name}`);
        } else {
            this.equippedText.setText('🖐️ Hand');
        }
    }
}
