/**
 * Field Registry
 * Definitions of available field types and their capabilities.
 */

export const FieldTypes = {
    TEXT: 'text',
    NUMBER: 'number',
    EMAIL: 'email',
    PHONE: 'phone',
    CURRENCY: 'currency',
    PICKLIST: 'picklist',
    DATE: 'date',
    DATETIME: 'datetime',
    BOOLEAN: 'boolean',
    LOOKUP: 'lookup',
    TEXTAREA: 'textarea',
    URL: 'url'
};

export const FieldRegistry = {
    [FieldTypes.TEXT]: {
        label: 'Single Line Text',
        defaultProps: { maxLength: 255 },
        renderComponent: 'TextField'
    },
    [FieldTypes.NUMBER]: {
        label: 'Number',
        defaultProps: { allowDecimals: true },
        renderComponent: 'NumberField'
    },
    [FieldTypes.PICKLIST]: {
        label: 'Picklist',
        defaultProps: { options: [] },
        renderComponent: 'SelectField'
    },
    [FieldTypes.CURRENCY]: {
        label: 'Currency',
        defaultProps: { code: 'INR' },
        renderComponent: 'CurrencyField'
    },
    // ... define others as needed
};
