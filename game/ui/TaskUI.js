/**
 * TaskUI - Shows active tasks/quests with progress
 * Displayed as a small panel on the right side
 */

export default class TaskUI {
    constructor(scene, taskSystem) {
        this.scene = scene;
        this.taskSystem = taskSystem;
        
        this.createUI();
    }

    createUI() {
        const x = 650;
        const y = 150;
        
        // Background panel
        this.panel = this.scene.add.rectangle(x, y, 140, 200, 0x000000, 0.7)
            .setOrigin(0, 0)
            .setDepth(100);
        
        // Title
        this.title = this.scene.add.text(x + 70, y + 10, 'Tasks', {
            fontSize: '18px',
            color: '#f39c12',
            fontFamily: 'Courier New'
        }).setOrigin(0.5).setDepth(101);
        
        // Task texts
        this.taskTexts = [];
        
        // Update tasks
        this.updateTasks();
        
        // Listen for task completion
        this.scene.scene.get('GameScene').events.on('taskCompleted', () => {
            this.updateTasks();
        });
    }

    updateTasks() {
        // Clear existing task texts
        this.taskTexts.forEach(text => text.destroy());
        this.taskTexts = [];
        
        const tasks = this.taskSystem.getActiveTasks();
        const startY = 180;
        
        tasks.forEach((task, index) => {
            if (task.completed) return;
            
            const y = startY + index * 60;
            
            // Task title
            const titleText = this.scene.add.text(660, y, task.title, {
                fontSize: '12px',
                color: '#ffffff',
                fontFamily: 'Courier New',
                wordWrap: { width: 120 }
            }).setDepth(101);
            
            // Progress
            const progressText = this.scene.add.text(660, y + 25, `${task.progress}/${task.amount}`, {
                fontSize: '12px',
                color: '#27ae60',
                fontFamily: 'Courier New'
            }).setDepth(101);
            
            this.taskTexts.push(titleText, progressText);
        });
        
        if (tasks.filter(t => !t.completed).length === 0) {
            const noTaskText = this.scene.add.text(720, 220, 'No active tasks', {
                fontSize: '12px',
                color: '#aaaaaa',
                fontFamily: 'Courier New'
            }).setOrigin(0.5).setDepth(101);
            
            this.taskTexts.push(noTaskText);
        }
    }
}
