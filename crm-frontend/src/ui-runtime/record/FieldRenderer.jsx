import React from 'react';
import { FieldTypes } from '../../core/schema/fieldRegistry';

const FieldRenderer = ({ fieldDef, value }) => {
    if (!fieldDef) return <span>-</span>;
    if (value === null || value === undefined) return <span className="text-gray-400">-</span>;

    let displayValue = value;

    // Basic formatting based on type
    if (fieldDef.type === FieldTypes.CURRENCY) {
        // Naive currency formatting
        displayValue = typeof value === 'number' ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value) : value;
    } else if (fieldDef.type === FieldTypes.DATE) {
        displayValue = new Date(value).toLocaleDateString();
    } else if (fieldDef.type === FieldTypes.PICKLIST) {
        if (Array.isArray(value)) {
            displayValue = value.join(', ');
        }
    }

    return (
        <div className="flex flex-col py-1">
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1 opacity-80">
                {fieldDef.label}
            </span>
            <div className="text-sm text-gray-900 min-h-[20px] font-medium break-words">
                {displayValue}
            </div>
        </div>
    );
};

export default FieldRenderer;
