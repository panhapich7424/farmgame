// Map & World System
class GameMap {
    constructor(name, width, height) {
        this.name = name;
        this.width = width;
        this.height = height;
        this.tiles = [];
        this.objects = [];
        this.npcs = [];
        this.doors = [];
        
        this.initializeTiles();
    }

    initializeTiles() {
        for (let y = 0; y < this.height; y++) {
            this.tiles[y] = [];
            for (let x = 0; x < this.width; x++) {
                this.tiles[y][x] = TILE_TYPES.GRASS;
            }
        }
    }

    getTile(x, y) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
            return TILE_TYPES.STONE;
        }
        return this.tiles[y][x];
    }

    setTile(x, y, type) {
        if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
            this.tiles[y][x] = type;
        }
    }

    isSolid(x, y) {
        const tile = this.getTile(x, y);
        return tile === TILE_TYPES.WATER || tile === TILE_TYPES.STONE || tile === TILE_TYPES.WOOD;
    }

    isFarmable(x, y) {
        const tile = this.getTile(x, y);
        return tile === TILE_TYPES.FARMLAND || tile === TILE_TYPES.GRASS;
    }

    addDoor(x, y, targetMap, targetX, targetY) {
        this.doors.push({ x, y, targetMap, targetX, targetY });
        this.setTile(x, y, TILE_TYPES.DOOR);
    }

    checkDoor(x, y) {
        return this.doors.find(door => door.x === x && door.y === y);
    }

    draw(ctx, offsetX = 0, offsetY = 0) {
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const tile = this.tiles[y][x];
                const px = x * TILE_SIZE + offsetX;
                const py = y * TILE_SIZE + offsetY;
                
                // Draw tile
                let color = "#7cb342"; // grass
                let emoji = null;
                
                switch(tile) {
                    case TILE_TYPES.DIRT:
                        color = "#8b7355";
                        break;
                    case TILE_TYPES.WATER:
                        color = "#2196f3";
                        emoji = "💧";
                        break;
                    case TILE_TYPES.STONE:
                        color = "#757575";
                        emoji = "🪨";
                        break;
                    case TILE_TYPES.WOOD:
                        color = "#5d4037";
                        emoji = "🌳";
                        break;
                    case TILE_TYPES.FARMLAND:
                        color = "#a1887f";
                        break;
                    case TILE_TYPES.TILLED:
                        color = "#6d4c41";
                        break;
                    case TILE_TYPES.WATERED:
                        color = "#4e342e";
                        break;
                    case TILE_TYPES.DOOR:
                        color = "#8b7355";
                        emoji = "🚪";
                        break;
                }
                
                drawRect(ctx, px, py, TILE_SIZE, TILE_SIZE, color);
                
                if (emoji) {
                    drawEmoji(ctx, emoji, px, py, TILE_SIZE);
                }
            }
        }
    }
}

class MapManager {
    constructor() {
        this.maps = {};
        this.currentMap = null;
        this.createMaps();
    }

    createMaps() {
        // Farm map
        const farm = new GameMap("farm", 25, 19);
        for (let y = 5; y < 15; y++) {
            for (let x = 5; x < 20; x++) {
                farm.setTile(x, y, TILE_TYPES.FARMLAND);
            }
        }
        // Add some decorative elements
        farm.setTile(2, 2, TILE_TYPES.WOOD);
        farm.setTile(22, 2, TILE_TYPES.WOOD);
        farm.setTile(2, 16, TILE_TYPES.STONE);
        farm.setTile(22, 16, TILE_TYPES.STONE);
        // Door to house
        farm.addDoor(12, 2, "house", 5, 8);
        // Door to village
        farm.addDoor(24, 9, "village", 1, 9);
        
        this.maps.farm = farm;

        // House map
        const house = new GameMap("house", 12, 10);
        for (let y = 0; y < 10; y++) {
            for (let x = 0; x < 12; x++) {
                house.setTile(x, y, TILE_TYPES.WOOD);
            }
        }
        for (let y = 1; y < 9; y++) {
            for (let x = 1; x < 11; x++) {
                house.setTile(x, y, TILE_TYPES.DIRT);
            }
        }
        house.addDoor(5, 9, "farm", 12, 3);
        this.maps.house = house;

        // Village map
        const village = new GameMap("village", 25, 19);
        // Add path
        for (let x = 0; x < 25; x++) {
            village.setTile(x, 9, TILE_TYPES.DIRT);
        }
        // Add some buildings
        for (let y = 3; y < 7; y++) {
            for (let x = 8; x < 12; x++) {
                village.setTile(x, y, TILE_TYPES.WOOD);
            }
        }
        village.addDoor(10, 6, "shop", 3, 5);
        village.addDoor(0, 9, "farm", 23, 9);
        this.maps.village = village;

        // Shop map
        const shop = new GameMap("shop", 8, 7);
        for (let y = 0; y < 7; y++) {
            for (let x = 0; x < 8; x++) {
                shop.setTile(x, y, TILE_TYPES.WOOD);
            }
        }
        for (let y = 1; y < 6; y++) {
            for (let x = 1; x < 7; x++) {
                shop.setTile(x, y, TILE_TYPES.DIRT);
            }
        }
        shop.addDoor(3, 6, "village", 10, 7);
        this.maps.shop = shop;

        this.currentMap = this.maps.farm;
    }

    getMap(name) {
        return this.maps[name];
    }

    switchMap(name, playerX, playerY) {
        if (this.maps[name]) {
            this.currentMap = this.maps[name];
            return { x: playerX, y: playerY };
        }
        return null;
    }
}
