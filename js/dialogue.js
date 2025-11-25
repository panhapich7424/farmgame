// Dialogue System
class DialogueSystem {
    constructor() {
        this.active = false;
        this.currentDialogue = null;
        this.currentNPC = null;
        this.onClose = null;
    }

    show(npc, context = "default") {
        this.active = true;
        this.currentNPC = npc;
        this.currentDialogue = npc.getDialogue(context);
        this.render();
    }

    hide() {
        this.active = false;
        this.currentDialogue = null;
        this.currentNPC = null;
        const box = document.querySelector('.dialogue-box');
        if (box) box.remove();
        if (this.onClose) {
            this.onClose();
            this.onClose = null;
        }
    }

    render() {
        // Remove existing dialogue box
        const existing = document.querySelector('.dialogue-box');
        if (existing) existing.remove();

        const overlay = document.getElementById('ui-overlay');
        const box = document.createElement('div');
        box.className = 'dialogue-box';
        
        box.innerHTML = `
            <div class="dialogue-portrait">${this.currentNPC.emoji}</div>
            <div class="dialogue-content">
                <div class="dialogue-text">${this.currentDialogue}</div>
                <div class="dialogue-continue">Press SPACE to continue</div>
            </div>
        `;
        
        overlay.appendChild(box);
    }

    isActive() {
        return this.active;
    }
}
