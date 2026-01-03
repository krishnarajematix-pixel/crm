/**
 * Entity Store Utilities
 * Helpers for managing normalized data (byId / allIds pattern).
 */

export const EntityStore = {
    // Create an empty entity state
    createEmpty: () => ({
        byId: {},
        allIds: []
    }),

    // Add a single record
    addOne: (state, record) => {
        if (!record.id) throw new Error("Record must have an ID");
        return {
            byId: { ...state.byId, [record.id]: record },
            allIds: state.allIds.includes(record.id) ? state.allIds : [...state.allIds, record.id]
        };
    },

    // Add multiple records
    addMany: (state, records) => {
        const newById = { ...state.byId };
        const newAllIds = [...state.allIds];

        records.forEach(record => {
            if (!record.id) return;
            if (!newById[record.id]) {
                newAllIds.push(record.id);
            }
            newById[record.id] = record;
        });

        return {
            byId: newById,
            allIds: newAllIds
        };
    },

    // Remove a record
    removeOne: (state, id) => {
        const { [id]: deleted, ...remainingById } = state.byId;
        return {
            byId: remainingById,
            allIds: state.allIds.filter(existingId => existingId !== id)
        };
    },

    // Update a record
    updateOne: (state, id, updates) => {
        if (!state.byId[id]) return state;
        return {
            ...state,
            byId: {
                ...state.byId,
                [id]: { ...state.byId[id], ...updates }
            }
        };
    },

    // Get all records as array
    getAll: (state) => {
        return state.allIds.map(id => state.byId[id]);
    }
};
