/**
 * InputSystem - Handles keyboard input with debouncing
 * Emits events: 'interact', 'inventory', 'save'
 * Provides: getMovementVector() for continuous movement
 */

export default class InputSystem extends Phaser.Events.EventEmitter {
    constructor(scene) {
        super();
        this.scene = scene;
        
        // Setup keyboard inputs
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.keys = scene.input.keyboard.addKeys({
            W: Phaser.Input.Keyboard.KeyCodes.W,
            A: Phaser.Input.Keyboard.KeyCodes.A,
            S: Phaser.Input.Keyboard.KeyCodes.S,
            D: Phaser.Input.Keyboard.KeyCodes.D,
            SPACE: Phaser.Input.Keyboard.KeyCodes.SPACE,
            Z: Phaser.Input.Keyboard.KeyCodes.Z,
            I: Phaser.Input.Keyboard.KeyCodes.I,
            E: Phaser.Input.Keyboard.KeyCodes.E,
            ESC: Phaser.Input.Keyboard.KeyCodes.ESC
        });
        
        // Debounce tracking
        this.lastInteract = 0;
        this.lastInventory = 0;
        this.lastSave = 0;
        this.debounceTime = 300; // ms
    }

    update() {
        const now = Date.now();
        
        // Check interact key (Space or Z or E)
        if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE) || 
            Phaser.Input.Keyboard.JustDown(this.keys.Z) ||
            Phaser.Input.Keyboard.JustDown(this.keys.E)) {
            if (now - this.lastInteract > this.debounceTime) {
                this.lastInteract = now;
                this.emit('interact');
            }
        }
        
        // Check inventory key (I)
        if (Phaser.Input.Keyboard.JustDown(this.keys.I)) {
            if (now - this.lastInventory > this.debounceTime) {
                this.lastInventory = now;
                this.emit('inventory');
            }
        }
        
        // Check save key (ESC)
        if (Phaser.Input.Keyboard.JustDown(this.keys.ESC)) {
            if (now - this.lastSave > this.debounceTime) {
                this.lastSave = now;
                this.emit('save');
            }
        }
    }

    getMovementVector() {
        const vector = { x: 0, y: 0 };
        
        // Check arrow keys or WASD
        if (this.cursors.left.isDown || this.keys.A.isDown) {
            vector.x = -1;
        } else if (this.cursors.right.isDown || this.keys.D.isDown) {
            vector.x = 1;
        }
        
        if (this.cursors.up.isDown || this.keys.W.isDown) {
            vector.y = -1;
        } else if (this.cursors.down.isDown || this.keys.S.isDown) {
            vector.y = 1;
        }
        
        // Normalize diagonal movement
        if (vector.x !== 0 && vector.y !== 0) {
            const length = Math.sqrt(vector.x * vector.x + vector.y * vector.y);
            vector.x /= length;
            vector.y /= length;
        }
        
        return vector;
    }

    isInteractPressed() {
        return this.keys.SPACE.isDown || this.keys.Z.isDown || this.keys.E.isDown;
    }
}
