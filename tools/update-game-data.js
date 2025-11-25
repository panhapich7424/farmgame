#!/usr/bin/env node

/**
 * Updates game-data.json with generated asset URLs
 * Run after generating and placing assets in game/assets/
 * 
 * Usage: node tools/update-game-data.js
 */

const fs = require('fs');
const path = require('path');

const gameDataPath = path.join(__dirname, '../game/data/game-data.json');

// Read current game data
const gameData = JSON.parse(fs.readFileSync(gameDataPath, 'utf8'));

// Update assets array
gameData.assets = [
    {
        name: 'player',
        type: 'spritesheet',
        url: 'assets/player.png',
        width: 96,
        height: 128,
        rows: 4,
        cols: 3
    },
    {
        name: 'crops',
        type: 'spritesheet',
        url: 'assets/crops.png',
        width: 256,
        height: 64,
        rows: 4,
        cols: 16
    },
    {
        name: 'tileset',
        type: 'image',
        url: 'assets/tileset.png',
        width: 256,
        height: 256
    },
    {
        name: 'anna_portrait',
        type: 'image',
        url: 'assets/anna_portrait.png',
        width: 64,
        height: 64
    },
    {
        name: 'tom_portrait',
        type: 'image',
        url: 'assets/tom_portrait.png',
        width: 64,
        height: 64
    },
    {
        name: 'hoe',
        type: 'image',
        url: 'assets/hoe.png',
        width: 32,
        height: 32
    },
    {
        name: 'wateringCan',
        type: 'image',
        url: 'assets/wateringCan.png',
        width: 32,
        height: 32
    },
    {
        name: 'sickle',
        type: 'image',
        url: 'assets/sickle.png',
        width: 32,
        height: 32
    },
    {
        name: 'axe',
        type: 'image',
        url: 'assets/axe.png',
        width: 32,
        height: 32
    },
    {
        name: 'pickaxe',
        type: 'image',
        url: 'assets/pickaxe.png',
        width: 32,
        height: 32
    }
];

// Update animations
gameData.animations = [
    {
        name: 'idle_down',
        frames: [{ key: 'player', frameIndex: 0 }],
        frameDuration: 0.2,
        loop: true
    },
    {
        name: 'walk_down',
        frames: [
            { key: 'player', frameIndex: 0 },
            { key: 'player', frameIndex: 1 },
            { key: 'player', frameIndex: 2 }
        ],
        frameDuration: 0.15,
        loop: true
    },
    {
        name: 'idle_up',
        frames: [{ key: 'player', frameIndex: 3 }],
        frameDuration: 0.2,
        loop: true
    },
    {
        name: 'walk_up',
        frames: [
            { key: 'player', frameIndex: 3 },
            { key: 'player', frameIndex: 4 },
            { key: 'player', frameIndex: 5 }
        ],
        frameDuration: 0.15,
        loop: true
    },
    {
        name: 'idle_left',
        frames: [{ key: 'player', frameIndex: 6 }],
        frameDuration: 0.2,
        loop: true
    },
    {
        name: 'walk_left',
        frames: [
            { key: 'player', frameIndex: 6 },
            { key: 'player', frameIndex: 7 },
            { key: 'player', frameIndex: 8 }
        ],
        frameDuration: 0.15,
        loop: true
    },
    {
        name: 'idle_right',
        frames: [{ key: 'player', frameIndex: 9 }],
        frameDuration: 0.2,
        loop: true
    },
    {
        name: 'walk_right',
        frames: [
            { key: 'player', frameIndex: 9 },
            { key: 'player', frameIndex: 10 },
            { key: 'player', frameIndex: 11 }
        ],
        frameDuration: 0.15,
        loop: true
    }
];

// Update NPC portraits
gameData.npcs.anna.portrait = 'assets/anna_portrait.png';
gameData.npcs.tom.portrait = 'assets/tom_portrait.png';

// Update item icons
gameData.items.seed_turnip.icon = 'assets/seed_turnip.png';
gameData.items.seed_potato.icon = 'assets/seed_potato.png';
gameData.items.seed_tomato.icon = 'assets/seed_tomato.png';
gameData.items.seed_corn.icon = 'assets/seed_corn.png';

// Write updated game data
fs.writeFileSync(gameDataPath, JSON.stringify(gameData, null, 2));

console.log('✅ game-data.json updated successfully!');
console.log('📦 Assets configured:');
console.log('   - Player spritesheet (4 directions × 3 frames)');
console.log('   - Crop spritesheet (4 crops × 4 stages)');
console.log('   - Tileset (8 tile types)');
console.log('   - NPC portraits (Anna, Tom)');
console.log('   - Tool icons (5 tools)');
console.log('   - Seed icons (4 seeds)');
console.log('\n🎮 Ready to play with pixel art graphics!');
