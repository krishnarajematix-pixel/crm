import { activityStore } from './activityStore';
import { ActivityTypes } from './activityTypes';

/**
 * Activity Factory
 * Helper functions to create standard activity entries.
 */

export const logStageChange = (recordId, oldStage, newStage, user = 'System') => {
    activityStore.addActivity(recordId, {
        type: ActivityTypes.STAGE_CHANGE,
        actor: user,
        message: `changed stage from ${oldStage} to ${newStage}`,
        metadata: { oldStage, newStage }
    });
};

export const logUpdate = (recordId, changes, user = 'System') => {
    // Generate a human readable summary of changes
    // e.g. "Updated Annual Revenue from $1000 to $2000"

    // For simplicity, we'll just log "Updated record" if complex, 
    // or specific field changes if simple.

    const fields = Object.keys(changes);
    if (fields.length === 0) return;

    const message = fields.length === 1
        ? `updated ${fields[0]} to "${changes[fields[0]]}"`
        : `updated ${fields.length} fields`;

    activityStore.addActivity(recordId, {
        type: ActivityTypes.UPDATED,
        actor: user,
        message: message,
        metadata: { changes }
    });
};
