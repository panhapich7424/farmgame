/**
 * TaskSystem - Manages quests/tasks with progress tracking and rewards
 * Task types: deliver_or_grow, talk_to_npc, reach_area
 */

export default class TaskSystem {
    constructor(scene, gameData) {
        this.scene = scene;
        this.gameData = gameData;
        
        // Active tasks
        this.activeTasks = new Map();
        
        // Task progress
        this.taskProgress = new Map();
        
        // Initialize tasks
        this.initializeTasks();
    }

    initializeTasks() {
        Object.entries(this.gameData.tasks).forEach(([taskId, taskData]) => {
            this.activeTasks.set(taskId, {
                id: taskId,
                title: taskData.title,
                type: taskData.type,
                target: taskData.target,
                amount: taskData.amount,
                reward: taskData.reward,
                completed: false
            });
            
            this.taskProgress.set(taskId, 0);
        });
    }

    checkProgress(action, target, amount = 1) {
        this.activeTasks.forEach((task, taskId) => {
            if (task.completed) return;
            
            // Check if action matches task type
            if (task.type === 'deliver_or_grow' && action === 'harvest') {
                if (task.target === target) {
                    const currentProgress = this.taskProgress.get(taskId) || 0;
                    const newProgress = currentProgress + amount;
                    this.taskProgress.set(taskId, newProgress);
                    
                    if (newProgress >= task.amount) {
                        this.completeTask(taskId);
                    }
                }
            }
        });
    }

    completeTask(taskId) {
        const task = this.activeTasks.get(taskId);
        if (!task || task.completed) return;
        
        task.completed = true;
        
        // Apply rewards
        if (task.reward.money) {
            this.scene.playerSystem.addMoney(task.reward.money);
        }
        
        if (task.reward.items) {
            Object.entries(task.reward.items).forEach(([itemId, quantity]) => {
                this.scene.inventorySystem.addItem(itemId, quantity);
            });
        }
        
        // Emit completion event
        this.scene.events.emit('taskCompleted', task);
        this.scene.events.emit('notification', `Task completed: ${task.title}!`);
    }

    getActiveTasks() {
        const tasks = [];
        this.activeTasks.forEach((task, taskId) => {
            const progress = this.taskProgress.get(taskId) || 0;
            tasks.push({
                ...task,
                progress,
                progressPercent: (progress / task.amount) * 100
            });
        });
        return tasks;
    }

    exportSave() {
        const data = {
            completed: [],
            progress: {}
        };
        
        this.activeTasks.forEach((task, taskId) => {
            if (task.completed) {
                data.completed.push(taskId);
            }
            data.progress[taskId] = this.taskProgress.get(taskId) || 0;
        });
        
        return data;
    }

    loadFromSave(data) {
        if (!data) return;
        
        if (data.completed) {
            data.completed.forEach(taskId => {
                const task = this.activeTasks.get(taskId);
                if (task) {
                    task.completed = true;
                }
            });
        }
        
        if (data.progress) {
            Object.entries(data.progress).forEach(([taskId, progress]) => {
                this.taskProgress.set(taskId, progress);
            });
        }
    }
}
