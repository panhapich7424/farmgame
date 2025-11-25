// NPC System
class NPC {
    constructor(id, data) {
        this.id = id;
        this.name = data.name;
        this.emoji = data.emoji;
        this.schedule = data.schedule;
        this.dialogue = data.dialogue;
        this.friendship = data.friendship || 0;
        this.x = 0;
        this.y = 0;
        this.currentMap = "village";
        this.width = 28;
        this.height = 28;
    }

    updatePosition(hour) {
        // Find current schedule slot
        for (let timeRange in this.schedule) {
            const [start, end] = timeRange.split('-').map(Number);
            if ((hour >= start && hour < end) || (start > end && (hour >= start || hour < end))) {
                const location = this.schedule[timeRange];
                this.currentMap = location.map;
                this.x = location.x * TILE_SIZE;
                this.y = location.y * TILE_SIZE;
                break;
            }
        }
    }

    getDialogue(context = "default") {
        const dialogueSet = this.dialogue[context] || this.dialogue.default;
        return dialogueSet[Math.floor(Math.random() * dialogueSet.length)];
    }

    increaseFriendship(amount = 5) {
        this.friendship = Math.min(255, this.friendship + amount);
    }

    draw(ctx, offsetX = 0, offsetY = 0) {
        const px = this.x + offsetX;
        const py = this.y + offsetY;
        
        drawRect(ctx, px, py, this.width, this.height, "#ff9800");
        drawEmoji(ctx, this.emoji, px - 2, py - 2, 32);
    }

    checkInteraction(playerX, playerY) {
        const distance = Math.sqrt(
            Math.pow(playerX - this.x, 2) + Math.pow(playerY - this.y, 2)
        );
        return distance < 50;
    }
}

class NPCManager {
    constructor() {
        this.npcs = {};
        this.initializeNPCs();
    }

    initializeNPCs() {
        for (let id in NPC_DATA) {
            this.npcs[id] = new NPC(id, NPC_DATA[id]);
        }
    }

    update(hour) {
        for (let id in this.npcs) {
            this.npcs[id].updatePosition(hour);
        }
    }

    getNPCsInMap(mapName) {
        return Object.values(this.npcs).filter(npc => npc.currentMap === mapName);
    }

    checkInteraction(mapName, playerX, playerY) {
        const npcs = this.getNPCsInMap(mapName);
        for (let npc of npcs) {
            if (npc.checkInteraction(playerX, playerY)) {
                return npc;
            }
        }
        return null;
    }

    draw(ctx, mapName, offsetX = 0, offsetY = 0) {
        const npcs = this.getNPCsInMap(mapName);
        for (let npc of npcs) {
            npc.draw(ctx, offsetX, offsetY);
        }
    }
}
