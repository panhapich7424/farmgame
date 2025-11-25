// Farming System
class FarmingSystem {
    constructor() {
        this.crops = {}; // key: "mapName_x_y", value: crop data
    }

    tillSoil(map, tx, ty) {
        if (map.isFarmable(tx, ty)) {
            map.setTile(tx, ty, TILE_TYPES.TILLED);
            return true;
        }
        return false;
    }

    waterSoil(map, tx, ty) {
        const tile = map.getTile(tx, ty);
        if (tile === TILE_TYPES.TILLED || tile === TILE_TYPES.WATERED) {
            map.setTile(tx, ty, TILE_TYPES.WATERED);
            
            // Water the crop if exists
            const key = `${map.name}_${tx}_${ty}`;
            if (this.crops[key]) {
                this.crops[key].watered = true;
            }
            return true;
        }
        return false;
    }

    plantSeed(map, tx, ty, cropType) {
        const tile = map.getTile(tx, ty);
        if (tile === TILE_TYPES.TILLED || tile === TILE_TYPES.WATERED) {
            const key = `${map.name}_${tx}_${ty}`;
            const cropData = CROPS_DATA[cropType];
            
            if (!cropData) return false;
            
            this.crops[key] = {
                type: cropType,
                stage: 0,
                daysInStage: 0,
                watered: tile === TILE_TYPES.WATERED,
                harvestable: false
            };
            return true;
        }
        return false;
    }

    harvestCrop(map, tx, ty) {
        const key = `${map.name}_${tx}_${ty}`;
        const crop = this.crops[key];
        
        if (crop && crop.harvestable) {
            const cropData = CROPS_DATA[crop.type];
            
            // If regrowable, reset to earlier stage
            if (cropData.regrow) {
                crop.stage = cropData.growth.length - 2;
                crop.daysInStage = 0;
                crop.harvestable = false;
                crop.watered = false;
            } else {
                delete this.crops[key];
                map.setTile(tx, ty, TILE_TYPES.TILLED);
            }
            
            return crop.type;
        }
        return null;
    }

    advanceDay(weather) {
        const autoWater = weather === "rainy";
        
        for (let key in this.crops) {
            const crop = this.crops[key];
            const cropData = CROPS_DATA[crop.type];
            
            // Auto-water if raining
            if (autoWater) {
                crop.watered = true;
            }
            
            // Only grow if watered
            if (crop.watered) {
                crop.daysInStage++;
                
                // Check if ready to advance stage
                if (crop.stage < cropData.growth.length) {
                    const daysNeeded = cropData.growth[crop.stage];
                    if (crop.daysInStage >= daysNeeded) {
                        crop.stage++;
                        crop.daysInStage = 0;
                        
                        // Check if fully grown
                        if (crop.stage >= cropData.growth.length) {
                            crop.harvestable = true;
                        }
                    }
                }
            }
            
            // Reset watered status
            crop.watered = false;
        }
    }

    getCrop(map, tx, ty) {
        const key = `${map.name}_${tx}_${ty}`;
        return this.crops[key];
    }

    draw(ctx, map, offsetX = 0, offsetY = 0) {
        for (let key in this.crops) {
            const [mapName, x, y] = key.split('_');
            if (mapName !== map.name) continue;
            
            const tx = parseInt(x);
            const ty = parseInt(y);
            const crop = this.crops[key];
            const cropData = CROPS_DATA[crop.type];
            
            if (!cropData) continue;
            
            const px = tx * TILE_SIZE + offsetX;
            const py = ty * TILE_SIZE + offsetY;
            
            // Draw crop based on stage
            let emoji = "🌱";
            const progress = crop.stage / cropData.growth.length;
            
            if (crop.harvestable) {
                emoji = cropData.emoji;
            } else if (progress > 0.66) {
                emoji = "🌿";
            } else if (progress > 0.33) {
                emoji = "🌱";
            }
            
            drawEmoji(ctx, emoji, px, py, TILE_SIZE);
            
            // Draw indicator if harvestable
            if (crop.harvestable) {
                ctx.fillStyle = "rgba(255, 215, 0, 0.3)";
                ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            }
        }
    }
}
