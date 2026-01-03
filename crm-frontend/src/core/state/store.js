import { INITIAL_STATE } from './stateShape';

/**
 * Central In-Memory Store
 * Acts as a temporary "backend" and runtime storage.
 * Currently just holds the state object.
 */

class Store {
    constructor() {
        this.state = JSON.parse(JSON.stringify(INITIAL_STATE)); // Deep copy initial state
        this.listeners = new Set();
    }

    getState() {
        return this.state;
    }

    // Basic update mechanism (will be replaced by reducers/actions later)
    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.notify();
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    }

    // Debug helper
    reset() {
        this.state = JSON.parse(JSON.stringify(INITIAL_STATE));
        this.notify();
    }
}

export const appStore = new Store();
