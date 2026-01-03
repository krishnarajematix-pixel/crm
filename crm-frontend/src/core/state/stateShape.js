/**
 * State Shape Definition
 * This file defines the contract for our application's state.
 * It serves as the single source of truth for data structure support.
 */

export const INITIAL_STATE = {
    // Domain Data (Normalized)
    entities: {
        users: { byId: {}, allIds: [] },
        leads: { byId: {}, allIds: [] },
        deals: { byId: {}, allIds: [] },
        accounts: { byId: {}, allIds: [] },
        contacts: { byId: {}, allIds: [] },
        tasks: { byId: {}, allIds: [] },
        meetings: { byId: {}, allIds: [] },
        requests: { byId: {}, allIds: [] }
    },

    // UI State
    ui: {
        global: {
            isLoading: false,
            theme: 'light',
            sidebarOpen: true
        },
        modals: {
            activeModal: null,
            modalProps: {}
        },
        toasts: []
    },

    // Session/User Context
    session: {
        currentUser: null,
        isAuthenticated: false,
        permissions: []
    }
};
