// Time & Day System
class TimeSystem {
    constructor() {
        this.minute = 0;
        this.hour = 6;
        this.day = 1;
        this.season = 0; // 0=spring, 1=summer, 2=fall, 3=winter
        this.weather = "sunny";
        this.timeSpeed = 100; // milliseconds per in-game minute
        this.lastUpdate = Date.now();
    }

    update() {
        const now = Date.now();
        if (now - this.lastUpdate >= this.timeSpeed) {
            this.lastUpdate = now;
            this.minute += 10;
            
            if (this.minute >= 60) {
                this.minute = 0;
                this.hour++;
                
                if (this.hour >= 24) {
                    this.hour = 0;
                    this.advanceDay();
                }
            }
            
            // Force sleep at 2 AM
            if (this.hour >= 2 && this.hour < 6) {
                return "sleep";
            }
        }
        return null;
    }

    advanceDay() {
        this.day++;
        this.hour = 6;
        this.minute = 0;
        
        if (this.day > 28) {
            this.day = 1;
            this.season = (this.season + 1) % 4;
        }
        
        this.generateWeather();
        return true;
    }

    generateWeather() {
        const rand = Math.random();
        if (rand < 0.7) this.weather = "sunny";
        else if (rand < 0.9) this.weather = "rainy";
        else this.weather = "storm";
    }

    getTimeString() {
        const period = this.hour < 12 ? "AM" : "PM";
        const displayHour = this.hour === 0 ? 12 : this.hour > 12 ? this.hour - 12 : this.hour;
        return `${displayHour}:${this.minute.toString().padStart(2, '0')} ${period}`;
    }

    getDayString() {
        return `${SEASONS[this.season]} ${this.day}`;
    }

    getWeatherEmoji() {
        if (this.weather === "sunny") return "☀️";
        if (this.weather === "rainy") return "🌧️";
        return "⛈️";
    }

    getCurrentSeason() {
        return SEASONS[this.season];
    }

    isShopOpen() {
        return this.hour >= 9 && this.hour < 17;
    }
}
