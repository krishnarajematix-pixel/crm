/**
 * Layout Engine
 * Defines how sections and layouts are structured.
 */

export const LayoutTypes = {
    ONE_COLUMN: 'one-column',
    TWO_COLUMN: 'two-column',
    THREE_COLUMN: 'three-column'
};

export const LayoutEngine = {
    // Helper to create a section definition
    createSection: (id, title, layout = LayoutTypes.TWO_COLUMN, fields = []) => ({
        id,
        title,
        layout,
        fields // Array of field IDs
    }),

    // Helper to create a page layout definition
    createPageLayout: (id, name, sections = []) => ({
        id,
        name,
        sections
    })
};
