// Main entry point
let game = null;

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function startNewGame() {
    game = new Game();
    showScreen('game-screen');
    game.start();
    showNotification("Welcome to your farm!");
}

function continueGame() {
    game = new Game();
    if (game.loadGame()) {
        showScreen('game-screen');
        game.start();
    } else {
        showNotification("No save file found!");
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const newGameBtn = document.getElementById('new-game-btn');
    const continueBtn = document.getElementById('continue-btn');
    
    newGameBtn.addEventListener('click', startNewGame);
    continueBtn.addEventListener('click', continueGame);
    
    // Check if save exists
    const tempGame = new Game();
    if (!tempGame.saveSystem.hasSave()) {
        continueBtn.disabled = true;
    }
});
