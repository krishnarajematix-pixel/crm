import { appStore } from '../state/store';
import { EntityStore } from '../state/entityStore';
import { logUpdate } from '../activity/activityFactory';

/**
 * Record Actions
 * Centralized logic for modifying record state.
 */

export const updateRecord = (moduleName, id, changes) => {
    const currentState = appStore.getState();
    const moduleState = currentState.entities[moduleName];

    if (!moduleState) {
        console.error(`Module ${moduleName} not found in state.`);
        return false;
    }

    // Use EntityStore helper to create new state for this module
    const updatedModuleState = EntityStore.updateOne(moduleState, id, changes);

    // Update central store
    appStore.setState({
        entities: {
            ...currentState.entities,
            [moduleName]: updatedModuleState
        }
    });

    // Emitting Activity Log
    logUpdate(id, changes, 'Current User'); // 'Current User' is conceptual for now
    return true;
};

export const createRecord = (moduleName, record) => {
    const currentState = appStore.getState();
    const moduleState = currentState.entities[moduleName];

    if (!moduleState) {
        console.error(`Module ${moduleName} not found in state.`);
        return null;
    }

    // Assign a random ID if not present (simple ID generation)
    const newRecord = {
        id: record.id || Date.now().toString(),
        ...record
    };

    const updatedModuleState = EntityStore.addOne(moduleState, newRecord);

    appStore.setState({
        entities: {
            ...currentState.entities,
            [moduleName]: updatedModuleState
        }
    });

    console.log(`[Action] Created record in ${moduleName}`, newRecord);
    return newRecord;
};
