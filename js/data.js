// Game data definitions
const CROPS_DATA = {
    turnip: {
        name: "Turnip",
        growth: [1, 1, 1, 1],
        season: "spring",
        regrow: false,
        buyPrice: 60,
        sellPrice: 90,
        emoji: "🥕"
    },
    potato: {
        name: "Potato",
        growth: [1, 2, 2],
        season: "spring",
        regrow: false,
        buyPrice: 80,
        sellPrice: 120,
        emoji: "🥔"
    },
    tomato: {
        name: "Tomato",
        growth: [2, 2, 2, 1],
        season: "summer",
        regrow: true,
        buyPrice: 100,
        sellPrice: 150,
        emoji: "🍅"
    },
    corn: {
        name: "Corn",
        growth: [2, 3, 2],
        season: "summer",
        regrow: false,
        buyPrice: 120,
        sellPrice: 180,
        emoji: "🌽"
    },
    pumpkin: {
        name: "Pumpkin",
        growth: [3, 3, 3],
        season: "fall",
        regrow: false,
        buyPrice: 150,
        sellPrice: 250,
        emoji: "🎃"
    },
    wheat: {
        name: "Wheat",
        growth: [1, 1, 1],
        season: "fall",
        regrow: false,
        buyPrice: 40,
        sellPrice: 60,
        emoji: "🌾"
    }
};

const TOOLS_DATA = {
    hoe: { name: "Hoe", emoji: "🔨", staminaCost: 2 },
    wateringCan: { name: "Watering Can", emoji: "💧", staminaCost: 2 },
    sickle: { name: "Sickle", emoji: "🗡️", staminaCost: 3 },
    axe: { name: "Axe", emoji: "🪓", staminaCost: 4 },
    pickaxe: { name: "Pickaxe", emoji: "⛏️", staminaCost: 4 }
};

const NPC_DATA = {
    anna: {
        name: "Anna",
        emoji: "👩",
        schedule: {
            "6-9": { map: "village", x: 5, y: 5 },
            "9-17": { map: "shop", x: 3, y: 2 },
            "17-22": { map: "village", x: 5, y: 5 },
            "22-6": { map: "village", x: 5, y: 5 }
        },
        dialogue: {
            default: ["Hello! Welcome to my shop!", "I sell seeds and tools."],
            rainy: ["It's raining today. Good for the crops!"],
            shop: ["What can I get for you today?"]
        },
        friendship: 0
    },
    tom: {
        name: "Tom",
        emoji: "👨",
        schedule: {
            "6-12": { map: "village", x: 10, y: 8 },
            "12-18": { map: "village", x: 15, y: 10 },
            "18-6": { map: "village", x: 10, y: 8 }
        },
        dialogue: {
            default: ["Hey there, farmer!", "Nice day for working the fields."],
            rainy: ["I don't like getting wet..."]
        },
        friendship: 0
    }
};

const SHOP_DATA = {
    shop: {
        name: "Anna's Shop",
        openHours: [9, 17],
        items: [
            { id: "turnip_seeds", name: "Turnip Seeds", type: "seed", crop: "turnip", price: 60, emoji: "🌱" },
            { id: "potato_seeds", name: "Potato Seeds", type: "seed", crop: "potato", price: 80, emoji: "🌱" },
            { id: "tomato_seeds", name: "Tomato Seeds", type: "seed", crop: "tomato", price: 100, emoji: "🌱" },
            { id: "corn_seeds", name: "Corn Seeds", type: "seed", crop: "corn", price: 120, emoji: "🌱" },
            { id: "pumpkin_seeds", name: "Pumpkin Seeds", type: "seed", crop: "pumpkin", price: 150, emoji: "🌱" },
            { id: "wheat_seeds", name: "Wheat Seeds", type: "seed", crop: "wheat", price: 40, emoji: "🌱" }
        ]
    }
};

const TILE_SIZE = 32;
const TILE_TYPES = {
    GRASS: 0,
    DIRT: 1,
    WATER: 2,
    STONE: 3,
    WOOD: 4,
    FARMLAND: 5,
    TILLED: 6,
    WATERED: 7,
    DOOR: 8
};

const SEASONS = ["spring", "summer", "fall", "winter"];
const WEATHER_TYPES = ["sunny", "rainy", "storm"];
