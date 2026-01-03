/**
 * Activity Store
 * Centralized place to store immutable activity logs.
 * 
 * Structure:
 * activities.byRecordId[recordId] = [Activity1, Activity2, ...]
 */

class ActivityStore {
    constructor() {
        this.activities = {
            byRecordId: {}
        };
        this.listeners = new Set();
    }

    // Get activities for a specific record
    getForRecord(recordId) {
        return this.activities.byRecordId[recordId] || [];
    }

    // Add a new activity
    addActivity(recordId, activity) {
        if (!this.activities.byRecordId[recordId]) {
            this.activities.byRecordId[recordId] = [];
        }

        const newActivity = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            ...activity
        };

        // Prepend so newest is first
        this.activities.byRecordId[recordId] = [newActivity, ...this.activities.byRecordId[recordId]];
        this.notify();
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach(listener => listener(this.activities));
    }
}

export const activityStore = new ActivityStore();
