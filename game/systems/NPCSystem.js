/**
 * NPCSystem - Manages NPC spawning, schedules, movement, and dialogue
 * NPCs follow daily schedules and can receive gifts for friendship
 */

export default class NPCSystem {
    constructor(scene, gameData) {
        this.scene = scene;
        this.gameData = gameData;
        
        // NPC instances
        this.npcs = new Map();
        
        // Create NPCs
        this.createNPCs();
    }

    createNPCs() {
        Object.entries(this.gameData.npcs).forEach(([npcId, npcData]) => {
            const npc = {
                id: npcId,
                name: npcData.name,
                portrait: npcData.portrait,
                schedule: npcData.schedule,
                dialogue: npcData.dialogue,
                friendship: npcData.friendship || 0,
                sprite: null,
                targetX: 0,
                targetY: 0,
                currentMap: 'farm'
            };
            
            // Create sprite (placeholder)
            npc.sprite = this.scene.add.text(0, 0, '👤', {
                fontSize: '28px'
            }).setOrigin(0.5);
            
            this.npcs.set(npcId, npc);
        });
        
        // Set initial positions based on schedule
        this.updateSchedules({ hour: 6, minute: 0 });
    }

    updateSchedules(time) {
        const timeStr = `${time.hour.toString().padStart(2, '0')}:${time.minute.toString().padStart(2, '0')}`;
        
        this.npcs.forEach(npc => {
            // Find matching schedule entry
            for (let scheduleEntry of npc.schedule) {
                const from = scheduleEntry.from;
                const to = scheduleEntry.to;
                
                if (this.isTimeBetween(timeStr, from, to)) {
                    npc.targetX = scheduleEntry.x;
                    npc.targetY = scheduleEntry.y;
                    npc.currentMap = scheduleEntry.map;
                    
                    // Move sprite to target (instant for now)
                    if (npc.currentMap === 'farm') {
                        npc.sprite.setPosition(npc.targetX, npc.targetY);
                        npc.sprite.setVisible(true);
                    } else {
                        npc.sprite.setVisible(false);
                    }
                    break;
                }
            }
        });
    }

    isTimeBetween(current, from, to) {
        // Simple time comparison (HH:MM format)
        return current >= from && current < to;
    }

    checkInteraction(playerX, playerY) {
        let closestNPC = null;
        let closestDist = 60; // interaction range
        
        this.npcs.forEach(npc => {
            if (!npc.sprite.visible) return;
            
            const dist = Phaser.Math.Distance.Between(
                playerX, playerY,
                npc.sprite.x, npc.sprite.y
            );
            
            if (dist < closestDist) {
                closestDist = dist;
                closestNPC = npc;
            }
        });
        
        return closestNPC;
    }

    getDialogue(npcId, context = 'default') {
        const npc = this.npcs.get(npcId);
        if (!npc) return null;
        
        const dialogueSet = npc.dialogue[context] || npc.dialogue.default;
        const randomIndex = Math.floor(Math.random() * dialogueSet.length);
        return dialogueSet[randomIndex];
    }

    increaseFriendship(npcId, amount = 5) {
        const npc = this.npcs.get(npcId);
        if (npc) {
            npc.friendship = Math.min(255, npc.friendship + amount);
        }
    }

    update(delta) {
        // Optional: smooth movement toward target positions
    }

    exportSave() {
        const data = {};
        this.npcs.forEach((npc, id) => {
            data[id] = {
                friendship: npc.friendship
            };
        });
        return data;
    }

    loadFromSave(data) {
        if (!data) return;
        
        Object.entries(data).forEach(([npcId, npcData]) => {
            const npc = this.npcs.get(npcId);
            if (npc) {
                npc.friendship = npcData.friendship;
            }
        });
    }
}
