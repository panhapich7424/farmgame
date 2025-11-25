// Save/Load System
class SaveSystem {
    constructor() {
        this.saveKey = 'farmingRPG_save';
    }

    saveGame(game) {
        const saveData = {
            player: {
                x: game.player.x,
                y: game.player.y,
                money: game.player.money,
                stamina: game.player.stamina,
                inventory: game.player.inventory.items,
                equippedTool: game.player.inventory.equippedTool
            },
            time: {
                minute: game.timeSystem.minute,
                hour: game.timeSystem.hour,
                day: game.timeSystem.day,
                season: game.timeSystem.season,
                weather: game.timeSystem.weather
            },
            currentMap: game.mapManager.currentMap.name,
            crops: game.farmingSystem.crops,
            npcs: {}
        };

        // Save NPC friendship
        for (let id in game.npcManager.npcs) {
            saveData.npcs[id] = {
                friendship: game.npcManager.npcs[id].friendship
            };
        }

        try {
            localStorage.setItem(this.saveKey, JSON.stringify(saveData));
            showNotification("Game saved!");
            return true;
        } catch (e) {
            console.error("Save failed:", e);
            showNotification("Save failed!");
            return false;
        }
    }

    loadGame(game) {
        try {
            const saveData = JSON.parse(localStorage.getItem(this.saveKey));
            if (!saveData) return false;

            // Restore player
            game.player.x = saveData.player.x;
            game.player.y = saveData.player.y;
            game.player.money = saveData.player.money;
            game.player.stamina = saveData.player.stamina;
            game.player.inventory.items = saveData.player.inventory;
            game.player.inventory.equippedTool = saveData.player.equippedTool;

            // Restore time
            game.timeSystem.minute = saveData.time.minute;
            game.timeSystem.hour = saveData.time.hour;
            game.timeSystem.day = saveData.time.day;
            game.timeSystem.season = saveData.time.season;
            game.timeSystem.weather = saveData.time.weather;

            // Restore map
            game.mapManager.currentMap = game.mapManager.getMap(saveData.currentMap);

            // Restore crops
            game.farmingSystem.crops = saveData.crops;

            // Restore NPC data
            if (saveData.npcs) {
                for (let id in saveData.npcs) {
                    if (game.npcManager.npcs[id]) {
                        game.npcManager.npcs[id].friendship = saveData.npcs[id].friendship;
                    }
                }
            }

            showNotification("Game loaded!");
            return true;
        } catch (e) {
            console.error("Load failed:", e);
            return false;
        }
    }

    hasSave() {
        return localStorage.getItem(this.saveKey) !== null;
    }

    deleteSave() {
        localStorage.removeItem(this.saveKey);
    }
}
