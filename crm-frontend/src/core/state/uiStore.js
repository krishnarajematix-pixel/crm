/**
 * UI Store
 * Manages transient UI state strictly separate from domain data.
 */

export const UIValues = {
    MODALS: {
        CREATE_LEAD: 'CREATE_LEAD',
        EDIT_LEAD: 'EDIT_LEAD',
        DELETE_CONFIRMATION: 'DELETE_CONFIRMATION',
        EXPORT_DATA: 'EXPORT_DATA'
    },

    VIEWS: {
        KANBAN: 'KANBAN',
        LIST: 'LIST',
        GRID: 'GRID'
    },

    SIDEBAR: {
        EXPANDED: 'EXPANDED',
        COLLAPSED: 'COLLAPSED'
    }
};

export const uiStore = {
    state: {
        activeModal: null,
        activeToast: null,
        currentView: UIValues.VIEWS.LIST,
        sidebarState: UIValues.SIDEBAR.EXPANDED
    },

    // Actions
    openModal: (modalId, props = {}) => ({
        type: 'OPEN_MODAL',
        payload: { modalId, props }
    }),

    closeModal: () => ({
        type: 'CLOSE_MODAL'
    }),

    setView: (viewType) => ({
        type: 'SET_VIEW',
        payload: viewType
    })
};
