// Player System
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 28;
        this.height = 28;
        this.speed = 2;
        this.direction = "down";
        this.moving = false;
        this.stamina = 100;
        this.maxStamina = 100;
        this.money = 500;
        this.inventory = new Inventory();
        
        // Give starting tools
        this.inventory.addItem("hoe", 1);
        this.inventory.addItem("wateringCan", 1);
        this.inventory.addItem("sickle", 1);
        this.inventory.addItem("turnip_seeds", 10);
        this.inventory.equipTool("hoe");
    }

    move(dx, dy, map) {
        const newX = this.x + dx * this.speed;
        const newY = this.y + dy * this.speed;
        
        // Check collision with map boundaries
        if (newX < 0 || newX + this.width > map.width * TILE_SIZE ||
            newY < 0 || newY + this.height > map.height * TILE_SIZE) {
            return;
        }
        
        // Check collision with solid tiles
        const corners = [
            getTileCoords(newX, newY),
            getTileCoords(newX + this.width, newY),
            getTileCoords(newX, newY + this.height),
            getTileCoords(newX + this.width, newY + this.height)
        ];
        
        for (let corner of corners) {
            if (map.isSolid(corner.tx, corner.ty)) {
                return;
            }
        }
        
        this.x = newX;
        this.y = newY;
        this.moving = true;
        
        if (dx > 0) this.direction = "right";
        else if (dx < 0) this.direction = "left";
        else if (dy > 0) this.direction = "down";
        else if (dy < 0) this.direction = "up";
    }

    getTileInFront() {
        let tx = Math.floor((this.x + this.width/2) / TILE_SIZE);
        let ty = Math.floor((this.y + this.height/2) / TILE_SIZE);
        
        if (this.direction === "up") ty--;
        else if (this.direction === "down") ty++;
        else if (this.direction === "left") tx--;
        else if (this.direction === "right") tx++;
        
        return { tx, ty };
    }

    useStamina(amount) {
        this.stamina = Math.max(0, this.stamina - amount);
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

    draw(ctx, offsetX = 0, offsetY = 0) {
        const px = this.x + offsetX;
        const py = this.y + offsetY;
        
        // Draw player body
        drawRect(ctx, px, py, this.width, this.height, "#ffd700");
        
        // Draw player emoji based on direction
        let emoji = "🧑";
        if (this.direction === "up") emoji = "🧑";
        else if (this.direction === "down") emoji = "🧑";
        else if (this.direction === "left") emoji = "🧑";
        else if (this.direction === "right") emoji = "🧑";
        
        drawEmoji(ctx, emoji, px - 2, py - 2, 32);
    }
}
