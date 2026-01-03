/**
 * View Registry
 * Defines structure for List Views, Kanban Views, etc.
 */

export const ViewTypes = {
    LIST: 'list',
    KANBAN: 'kanban',
    DETAILS: 'details'
};

export const ViewRegistry = {
    // Define a list view column structure
    createColumn: (fieldId, width = 150, sortable = true) => ({
        fieldId,
        width,
        sortable
    }),

    // Define a full list view configuration
    createListView: (id, name, columns = [], filters = []) => ({
        id,
        name,
        type: ViewTypes.LIST,
        columns,
        filters
    }),

    // Define kanban settings
    createKanbanView: (id, name, stageField, aggregateField) => ({
        id,
        name,
        type: ViewTypes.KANBAN,
        stageField, // e.g., 'status'
        aggregateField // e.g., 'amount'
    })
};
