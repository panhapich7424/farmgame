/**
 * PlayerSystem - Manages player sprite, movement, animations, and stats
 * Inputs: movement vector from InputSystem
 * Outputs: player position, facing direction, stamina
 */

export default class PlayerSystem {
    constructor(scene, startX, startY, gameData) {
        this.scene = scene;
        this.gameData = gameData;
        
        // Player stats
        this.stamina = gameData.player.staminaMax;
        this.maxStamina = gameData.player.staminaMax;
        this.money = 500;
        this.facing = 'down';
        
        // Create player sprite
        this.createPlayer(startX, startY);
    }

    createPlayer(x, y) {
        // Create player as physics sprite (or rectangle if no sprite)
        if (this.scene.textures.exists('player')) {
            this.player = this.scene.physics.add.sprite(x, y, 'player');
            this.player.setCollideWorldBounds(true);
            this.player.body.setSize(28, 28);
        } else {
            // Placeholder - create as sprite with graphics
            this.player = this.scene.physics.add.sprite(x, y, null);
            this.player.setDisplaySize(32, 32);
            this.player.setCollideWorldBounds(true);
            
            // Add visual representation
            const graphics = this.scene.add.graphics();
            graphics.fillStyle(0xffd700, 1);
            graphics.fillRect(-16, -16, 32, 32);
            graphics.generateTexture('playerPlaceholder', 32, 32);
            graphics.destroy();
            
            this.player.setTexture('playerPlaceholder');
            
            // Add emoji overlay
            this.playerEmoji = this.scene.add.text(x, y, '🧑', {
                fontSize: '28px'
            }).setOrigin(0.5).setDepth(10);
        }
        
        // Set speed
        this.speed = this.gameData.player.speed;
    }

    update(delta) {
        if (!this.player || !this.player.body) return;
        
        const movement = this.scene.inputSystem.getMovementVector();
        
        // Apply movement
        this.player.setVelocity(movement.x * this.speed, movement.y * this.speed);
        
        // Update facing direction and animation
        if (movement.x !== 0 || movement.y !== 0) {
            if (Math.abs(movement.x) > Math.abs(movement.y)) {
                this.facing = movement.x > 0 ? 'right' : 'left';
            } else {
                this.facing = movement.y > 0 ? 'down' : 'up';
            }
            
            // Play walk animation if exists
            const animKey = `walk_${this.facing}`;
            if (this.player.anims && this.scene.anims.exists(animKey)) {
                this.player.play(animKey, true);
            }
        } else {
            // Play idle animation if exists
            const animKey = `idle_${this.facing}`;
            if (this.player.anims && this.scene.anims.exists(animKey)) {
                this.player.play(animKey, true);
            } else if (this.player.anims) {
                this.player.stop();
            }
        }
        
        // Update emoji position if using placeholder
        if (this.playerEmoji) {
            this.playerEmoji.setPosition(this.player.x, this.player.y);
        }
    }

    getFacingTile() {
        const tileSize = this.gameData.maps.farm.tileSize;
        let targetX = this.player.x;
        let targetY = this.player.y;
        
        const offset = 32;
        
        switch(this.facing) {
            case 'up': targetY -= offset; break;
            case 'down': targetY += offset; break;
            case 'left': targetX -= offset; break;
            case 'right': targetX += offset; break;
        }
        
        return {
            x: Math.floor(targetX / tileSize),
            y: Math.floor(targetY / tileSize)
        };
    }

    useStamina(amount) {
        this.stamina = Math.max(0, this.stamina - amount);
        if (this.stamina === 0) {
            this.scene.events.emit('notification', 'Out of stamina! Rest needed.');
        }
    }

    restoreStamina(amount) {
        this.stamina = Math.min(this.maxStamina, this.stamina + amount);
    }

    addMoney(amount) {
        this.money += amount;
    }

    removeMoney(amount) {
        if (this.money >= amount) {
            this.money -= amount;
            return true;
        }
        return false;
    }

    exportSave() {
        return {
            x: this.player.x,
            y: this.player.y,
            stamina: this.stamina,
            money: this.money,
            facing: this.facing
        };
    }

    loadFromSave(data) {
        if (!data) return;
        this.player.setPosition(data.x, data.y);
        this.stamina = data.stamina;
        this.money = data.money;
        this.facing = data.facing || 'down';
    }
}
