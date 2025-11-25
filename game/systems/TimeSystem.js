/**
 * TimeSystem - Manages in-game time, day counter, seasons, and weather
 * Emits: 'newHour', 'newDay'
 * Config: minutesPerRealSecond (default: 1 game-minute per second)
 */

export default class TimeSystem extends Phaser.Events.EventEmitter {
    constructor(scene, gameData) {
        super();
        this.scene = scene;
        this.gameData = gameData;
        
        // Time config
        this.minutesPerRealSecond = 1;
        this.msPerMinute = 1000 / this.minutesPerRealSecond;
        
        // Current time
        this.hour = 6;
        this.minute = 0;
        this.day = 1;
        this.season = 'spring';
        this.weather = 'sunny';
        
        // Accumulator for time progression
        this.timeAccumulator = 0;
        
        // Generate initial weather
        this.generateWeather();
    }

    update(delta) {
        this.timeAccumulator += delta;
        
        // Advance time by minutes
        while (this.timeAccumulator >= this.msPerMinute) {
            this.timeAccumulator -= this.msPerMinute;
            this.advanceMinute();
        }
    }

    advanceMinute() {
        this.minute++;
        
        if (this.minute >= 60) {
            this.minute = 0;
            this.advanceHour();
        }
    }

    advanceHour() {
        this.hour++;
        this.emit('newHour', this.hour);
        
        if (this.hour >= 24) {
            this.hour = 0;
            this.advanceDay();
        }
    }

    advanceDay() {
        this.day++;
        
        // Change season every 28 days
        if (this.day > 28) {
            this.day = 1;
            this.advanceSeason();
        }
        
        this.generateWeather();
        this.emit('newDay', this.day, this.weather);
    }

    advanceSeason() {
        const seasons = ['spring', 'summer', 'fall', 'winter'];
        const currentIndex = seasons.indexOf(this.season);
        this.season = seasons[(currentIndex + 1) % seasons.length];
    }

    generateWeather() {
        const rand = Math.random();
        if (rand < 0.7) {
            this.weather = 'sunny';
        } else if (rand < 0.9) {
            this.weather = 'rainy';
        } else {
            this.weather = 'storm';
        }
    }

    getCurrentTime() {
        return {
            hour: this.hour,
            minute: this.minute,
            day: this.day,
            season: this.season,
            weather: this.weather
        };
    }

    getTimeString() {
        const period = this.hour < 12 ? 'AM' : 'PM';
        const displayHour = this.hour === 0 ? 12 : this.hour > 12 ? this.hour - 12 : this.hour;
        const minuteStr = this.minute.toString().padStart(2, '0');
        return `${displayHour}:${minuteStr} ${period}`;
    }

    getDayString() {
        return `${this.season} ${this.day}`;
    }

    getWeatherEmoji() {
        switch(this.weather) {
            case 'sunny': return '☀️';
            case 'rainy': return '🌧️';
            case 'storm': return '⛈️';
            default: return '☀️';
        }
    }

    isShopOpen(shopId) {
        const shop = this.gameData.shops[shopId];
        if (!shop) return false;
        
        const openHour = parseInt(shop.open.split(':')[0]);
        const closeHour = parseInt(shop.close.split(':')[0]);
        
        return this.hour >= openHour && this.hour < closeHour;
    }

    exportSave() {
        return {
            hour: this.hour,
            minute: this.minute,
            day: this.day,
            season: this.season,
            weather: this.weather
        };
    }

    loadFromSave(data) {
        if (!data) return;
        this.hour = data.hour;
        this.minute = data.minute;
        this.day = data.day;
        this.season = data.season;
        this.weather = data.weather;
    }
}
