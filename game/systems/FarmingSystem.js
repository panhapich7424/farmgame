/**
 * FarmingSystem - Manages soil states, crop growth, and harvesting
 * SoilState: { tilled, watered, cropId, growthStage, daysWatered }
 * Methods: hoeAt, plantSeed, waterAt, harvestAt, processNewDay
 */

export default class FarmingSystem {
    constructor(scene, gameData) {
        this.scene = scene;
        this.gameData = gameData;
        
        // Soil states keyed by "x_y"
        this.soilStates = new Map();
        
        // Visual indicators
        this.cropSprites = new Map();
    }

    getSoilKey(tileX, tileY) {
        return `${tileX}_${tileY}`;
    }

    getSoilState(tileX, tileY) {
        const key = this.getSoilKey(tileX, tileY);
        return this.soilStates.get(key);
    }

    isFarmable(tileX, tileY) {
        // Check if tile is in farmable area
        const tiles = this.scene.farmTiles.getChildren();
        return tiles.some(tile => 
            tile.getData('tileX') === tileX && 
            tile.getData('tileY') === tileY &&
            tile.getData('farmable') === true
        );
    }

    hoeAt(tileX, tileY) {
        if (!this.isFarmable(tileX, tileY)) return false;
        
        const key = this.getSoilKey(tileX, tileY);
        let soil = this.soilStates.get(key);
        
        if (!soil) {
            soil = {
                tilled: false,
                watered: false,
                cropId: null,
                growthStage: 0,
                daysWatered: 0
            };
            this.soilStates.set(key, soil);
        }
        
        if (!soil.tilled && !soil.cropId) {
            soil.tilled = true;
            this.updateTileVisual(tileX, tileY);
            return true;
        }
        
        return false;
    }

    plantSeed(cropId, tileX, tileY) {
        const soil = this.getSoilState(tileX, tileY);
        if (!soil || !soil.tilled || soil.cropId) return false;
        
        const cropData = this.gameData.crops[cropId];
        if (!cropData) return false;
        
        // Check season
        const currentSeason = this.scene.timeSystem.season;
        if (!cropData.season.includes(currentSeason)) {
            this.scene.events.emit('notification', `Wrong season for ${cropData.name}!`);
            return false;
        }
        
        soil.cropId = cropId;
        soil.growthStage = 0;
        soil.daysWatered = 0;
        
        this.createCropSprite(tileX, tileY, cropId, 0);
        return true;
    }

    waterAt(tileX, tileY) {
        const soil = this.getSoilState(tileX, tileY);
        if (!soil || !soil.tilled) return false;
        
        soil.watered = true;
        this.updateTileVisual(tileX, tileY);
        return true;
    }

    harvestAt(tileX, tileY) {
        const soil = this.getSoilState(tileX, tileY);
        if (!soil || !soil.cropId) return null;
        
        const cropData = this.gameData.crops[soil.cropId];
        const totalStages = cropData.growthStages;
        
        // Check if fully grown
        if (soil.growthStage < totalStages) return null;
        
        const result = {
            cropId: soil.cropId,
            quantity: 1,
            quality: 'normal'
        };
        
        // Handle regrowable crops
        if (cropData.regrow) {
            soil.growthStage = totalStages - 1;
            soil.daysWatered = 0;
            soil.watered = false;
            this.updateCropSprite(tileX, tileY, soil.cropId, soil.growthStage);
        } else {
            // Clear crop
            soil.cropId = null;
            soil.growthStage = 0;
            soil.daysWatered = 0;
            soil.watered = false;
            this.removeCropSprite(tileX, tileY);
        }
        
        this.updateTileVisual(tileX, tileY);
        return result;
    }

    processNewDay(weather) {
        const autoWater = weather === 'rainy';
        
        this.soilStates.forEach((soil, key) => {
            if (!soil.cropId) return;
            
            // Auto-water if raining
            if (autoWater) {
                soil.watered = true;
            }
            
            // Only grow if watered
            if (soil.watered) {
                const cropData = this.gameData.crops[soil.cropId];
                const currentStage = soil.growthStage;
                
                if (currentStage < cropData.growthStages) {
                    soil.daysWatered++;
                    
                    // Check if ready to advance stage
                    const daysNeeded = cropData.daysPerStage[currentStage];
                    if (soil.daysWatered >= daysNeeded) {
                        soil.growthStage++;
                        soil.daysWatered = 0;
                        
                        // Update visual
                        const [tileX, tileY] = key.split('_').map(Number);
                        this.updateCropSprite(tileX, tileY, soil.cropId, soil.growthStage);
                    }
                }
            }
            
            // Reset watered status
            soil.watered = false;
        });
    }

    updateTileVisual(tileX, tileY) {
        const soil = this.getSoilState(tileX, tileY);
        const tiles = this.scene.farmTiles.getChildren();
        const tile = tiles.find(t => 
            t.getData('tileX') === tileX && 
            t.getData('tileY') === tileY
        );
        
        if (!tile) return;
        
        if (soil && soil.tilled) {
            tile.setFillStyle(soil.watered ? 0x4e342e : 0x6d4c41);
        } else {
            tile.setFillStyle(0x8b7355);
        }
    }

    createCropSprite(tileX, tileY, cropId, stage) {
        const key = this.getSoilKey(tileX, tileY);
        const tileSize = this.gameData.maps.farm.tileSize;
        const x = tileX * tileSize + tileSize / 2;
        const y = tileY * tileSize + tileSize / 2;
        
        // Use emoji for crop visualization
        const emoji = this.getCropEmoji(cropId, stage);
        const sprite = this.scene.add.text(x, y, emoji, {
            fontSize: '16px'
        }).setOrigin(0.5);
        
        this.cropSprites.set(key, sprite);
    }

    updateCropSprite(tileX, tileY, cropId, stage) {
        const key = this.getSoilKey(tileX, tileY);
        const sprite = this.cropSprites.get(key);
        
        if (sprite) {
            const emoji = this.getCropEmoji(cropId, stage);
            sprite.setText(emoji);
        }
    }

    removeCropSprite(tileX, tileY) {
        const key = this.getSoilKey(tileX, tileY);
        const sprite = this.cropSprites.get(key);
        
        if (sprite) {
            sprite.destroy();
            this.cropSprites.delete(key);
        }
    }

    getCropEmoji(cropId, stage) {
        const cropData = this.gameData.crops[cropId];
        const totalStages = cropData.growthStages;
        const progress = stage / totalStages;
        
        if (stage >= totalStages) {
            // Fully grown - use crop-specific emoji
            switch(cropId) {
                case 'turnip': return '🥕';
                case 'potato': return '🥔';
                case 'tomato': return '🍅';
                case 'corn': return '🌽';
                default: return '🌾';
            }
        } else if (progress > 0.66) {
            return '🌿';
        } else if (progress > 0.33) {
            return '🌱';
        } else {
            return '🌱';
        }
    }

    update(delta) {
        // Optional: add visual effects, animations
    }

    exportSave() {
        const data = {};
        this.soilStates.forEach((soil, key) => {
            data[key] = { ...soil };
        });
        return data;
    }

    loadFromSave(data) {
        if (!data) return;
        
        // Clear existing
        this.soilStates.clear();
        this.cropSprites.forEach(sprite => sprite.destroy());
        this.cropSprites.clear();
        
        // Load saved states
        Object.entries(data).forEach(([key, soil]) => {
            this.soilStates.set(key, soil);
            
            const [tileX, tileY] = key.split('_').map(Number);
            this.updateTileVisual(tileX, tileY);
            
            if (soil.cropId) {
                this.createCropSprite(tileX, tileY, soil.cropId, soil.growthStage);
            }
        });
    }
}
