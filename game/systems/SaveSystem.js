/**
 * SaveSystem - Handles game state persistence
 * Default: LocalStorage
 * Optional: Firebase Firestore (requires configuration)
 */

export default class SaveSystem {
    constructor(scene) {
        this.scene = scene;
        this.saveKey = 'demofarm_save';
        this.useFirebase = false; // Set to true to use Firebase
    }

    save(saveData) {
        try {
            const saveString = JSON.stringify(saveData);
            
            if (this.useFirebase) {
                this.saveToFirebase(saveData);
            } else {
                localStorage.setItem(this.saveKey, saveString);
            }
            
            return true;
        } catch (error) {
            console.error('Save failed:', error);
            return false;
        }
    }

    load() {
        try {
            if (this.useFirebase) {
                return this.loadFromFirebase();
            } else {
                const saveString = localStorage.getItem(this.saveKey);
                if (!saveString) return null;
                
                return JSON.parse(saveString);
            }
        } catch (error) {
            console.error('Load failed:', error);
            return null;
        }
    }

    hasSave() {
        if (this.useFirebase) {
            // Check Firebase
            return false; // Implement Firebase check
        } else {
            return localStorage.getItem(this.saveKey) !== null;
        }
    }

    deleteSave() {
        if (this.useFirebase) {
            // Delete from Firebase
        } else {
            localStorage.removeItem(this.saveKey);
        }
    }

    // Firebase methods (stub - implement with Firebase SDK)
    saveToFirebase(saveData) {
        console.log('Firebase save not implemented');
        // Example:
        // const db = firebase.firestore();
        // db.collection('saves').doc(userId).set(saveData);
    }

    loadFromFirebase() {
        console.log('Firebase load not implemented');
        return null;
        // Example:
        // const db = firebase.firestore();
        // const doc = await db.collection('saves').doc(userId).get();
        // return doc.data();
    }
}
