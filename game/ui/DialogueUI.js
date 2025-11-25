/**
 * DialogueUI - Shows NPC dialogue with portrait and text
 * Click or press Space to close
 */

export default class DialogueUI {
    constructor(scene) {
        this.scene = scene;
        this.visible = false;
        this.currentNPC = null;
        
        this.createUI();
        this.hide();
    }

    createUI() {
        const centerX = 400;
        const bottomY = 500;
        
        // Background box
        this.background = this.scene.add.rectangle(centerX, bottomY, 700, 150, 0x000000, 0.95)
            .setDepth(300)
            .setInteractive();
        
        this.background.on('pointerdown', () => this.hide());
        
        // Border
        this.border = this.scene.add.rectangle(centerX, bottomY, 700, 150)
            .setStrokeStyle(3, 0xffffff)
            .setDepth(300);
        
        // Portrait (emoji)
        this.portrait = this.scene.add.text(120, bottomY, '👤', {
            fontSize: '64px'
        }).setOrigin(0.5).setDepth(301);
        
        // NPC name
        this.nameText = this.scene.add.text(200, bottomY - 60, 'NPC', {
            fontSize: '20px',
            color: '#f39c12',
            fontFamily: 'Courier New',
            fontStyle: 'bold'
        }).setDepth(301);
        
        // Dialogue text
        this.dialogueText = this.scene.add.text(200, bottomY - 30, '', {
            fontSize: '16px',
            color: '#ffffff',
            fontFamily: 'Courier New',
            wordWrap: { width: 450 }
        }).setDepth(301);
        
        // Continue hint
        this.continueText = this.scene.add.text(centerX + 300, bottomY + 60, 'Press SPACE or Click', {
            fontSize: '12px',
            color: '#aaaaaa',
            fontFamily: 'Courier New'
        }).setOrigin(1, 0.5).setDepth(301);
        
        // Setup space key
        this.scene.input.keyboard.on('keydown-SPACE', () => {
            if (this.visible) {
                this.hide();
            }
        });
    }

    show(npc) {
        this.visible = true;
        this.currentNPC = npc;
        
        // Get dialogue
        const dialogue = npc.dialogue.greeting?.[0] || npc.dialogue.default?.[0] || 'Hello!';
        
        // Update UI
        this.portrait.setText(npc.emoji || '👤');
        this.nameText.setText(npc.name);
        this.dialogueText.setText(dialogue);
        
        // Show all elements
        this.background.setVisible(true);
        this.border.setVisible(true);
        this.portrait.setVisible(true);
        this.nameText.setVisible(true);
        this.dialogueText.setVisible(true);
        this.continueText.setVisible(true);
        
        // Increase friendship
        if (this.scene.scene.get('GameScene').npcSystem) {
            this.scene.scene.get('GameScene').npcSystem.increaseFriendship(npc.id, 1);
        }
    }

    hide() {
        this.visible = false;
        this.currentNPC = null;
        
        this.background.setVisible(false);
        this.border.setVisible(false);
        this.portrait.setVisible(false);
        this.nameText.setVisible(false);
        this.dialogueText.setVisible(false);
        this.continueText.setVisible(false);
    }
}
