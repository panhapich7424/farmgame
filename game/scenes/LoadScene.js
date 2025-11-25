/**
 * LoadScene - Loads game data JSON and all assets
 * Supports both local and remote (Firebase Storage) data URLs
 * Priority: window.GAME_DATA_URL > /data/game-data.json
 */

export default class LoadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'LoadScene' });
    }

    preload() {
        // Display loading progress
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;
        
        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(centerX - 160, centerY - 25, 320, 50);
        
        const loadingText = this.add.text(centerX, centerY - 50, 'Loading Assets...', {
            fontSize: '20px',
            color: '#ffffff',
            fontFamily: 'Courier New'
        }).setOrigin(0.5);
        
        // Progress bar update
        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0x27ae60, 1);
            progressBar.fillRect(centerX - 150, centerY - 15, 300 * value, 30);
        });
        
        this.load.on('complete', () => {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
        });
        
        // Determine data URL
        const dataUrl = window.GAME_DATA_URL || 'data/game-data.json';
        
        // Load game data JSON
        this.load.json('gameData', dataUrl);
    }

    create() {
        // Retrieve loaded game data
        const gameData = this.cache.json.get('gameData');
        
        if (!gameData) {
            console.error('Failed to load game data!');
            this.add.text(400, 300, 'Error: Failed to load game data', {
                fontSize: '20px',
                color: '#ff0000'
            }).setOrigin(0.5);
            return;
        }
        
        // Store game data globally
        this.game.gameData = gameData;
        this.registry.set('gameData', gameData);
        
        // Load assets defined in game data
        this.loadGameAssets(gameData);
    }

    loadGameAssets(gameData) {
        const assets = gameData.assets || [];
        
        // Track if we need to load any assets
        let assetsToLoad = 0;
        
        assets.forEach(asset => {
            if (asset.url && asset.url !== '') {
                assetsToLoad++;
                
                if (asset.type === 'spritesheet') {
                    this.load.spritesheet(asset.name, asset.url, {
                        frameWidth: asset.width / asset.cols,
                        frameHeight: asset.height / asset.rows
                    });
                } else if (asset.type === 'image') {
                    this.load.image(asset.name, asset.url);
                }
            }
        });
        
        // If assets need loading, wait for completion
        if (assetsToLoad > 0) {
            this.load.once('complete', () => {
                this.startGame();
            });
            this.load.start();
        } else {
            // No assets to load, start immediately
            this.startGame();
        }
    }

    startGame() {
        // Create animations from game data
        this.createAnimations();
        
        // Start main game scenes
        this.scene.start('GameScene');
        this.scene.start('UIScene');
    }

    createAnimations() {
        const gameData = this.game.gameData;
        const animations = gameData.animations || [];
        
        animations.forEach(anim => {
            if (this.anims.exists(anim.name)) return;
            
            // Check if the texture exists before creating animation
            const firstFrame = anim.frames[0];
            if (!firstFrame || !this.textures.exists(firstFrame.key)) {
                console.log(`Skipping animation "${anim.name}" - texture "${firstFrame?.key}" not found`);
                return;
            }
            
            const frames = anim.frames.map(f => ({
                key: f.key,
                frame: f.frameIndex
            }));
            
            this.anims.create({
                key: anim.name,
                frames: frames,
                frameRate: 1 / (anim.frameDuration || 0.1),
                repeat: anim.loop ? -1 : 0
            });
        });
    }
}
