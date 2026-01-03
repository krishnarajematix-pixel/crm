import React from 'react';
import { Search, X, Check } from 'lucide-react';
import { FieldTypes } from '../../core/schema/fieldRegistry';

const FilterSidebar = ({ schema, filters, onFilterChange }) => {
    if (!schema) return null;

    // We typically filter by fields in the layout or specific filterable fields
    // For now, let's just take the first 5-6 fields from the schema for simplicity
    // or all fields that are PICKLIST, BOOLEAN, or important TEXT fields.
    const filterableFields = Object.keys(schema.fields).filter(fieldId => {
        const field = schema.fields[fieldId];
        // Skip ID or very large text areas for basic filtering
        if (field.readOnly && fieldId !== 'owner') return false;
        if (field.type === FieldTypes.TEXTAREA) return false;
        return true;
    });

    const handleFilterChange = (fieldId, value) => {
        // If value is empty string, remove the filter
        onFilterChange(fieldId, value === '' ? undefined : value);
    };

    const renderFilterInput = (fieldId) => {
        const field = schema.fields[fieldId];
        const currentValue = filters[fieldId] || '';

        if (field.type === FieldTypes.PICKLIST) {
            return (
                <div className="space-y-1">
                    {field.options.map((option) => (
                        <label key={option} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-gray-900">
                            <input
                                type="checkbox"
                                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                checked={Array.isArray(currentValue) ? currentValue.includes(option) : currentValue === option}
                                onChange={(e) => {
                                    // Handle multi-select logic if we want, or simple single select for now
                                    // For simplicity, let's treat this as a toggle for now, or just single select
                                    // Let's implement single select via checkboxes for the demo to match basic filtering
                                    if (currentValue === option) {
                                        handleFilterChange(fieldId, undefined);
                                    } else {
                                        handleFilterChange(fieldId, option);
                                    }
                                }}
                            />
                            {option}
                        </label>
                    ))}
                </div>
            );
        }

        return (
            <div className="relative">
                <input
                    type="text"
                    placeholder={`Filter by ${field.label}...`}
                    className="w-full text-xs border border-gray-200 rounded-md px-2 py-1.5 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    value={currentValue}
                    onChange={(e) => handleFilterChange(fieldId, e.target.value)}
                />
            </div>
        );
    };

    return (
        <div className="w-72 border-r border-crm-base/10 bg-white/60 flex flex-col h-full overflow-y-auto backdrop-blur-md">
            <div className="h-16 px-6 border-b border-crm-base/10 flex justify-between items-center bg-white/80 sticky top-0 z-10">
                <h3 className="font-bold text-crm-base text-lg tracking-tight">Filters</h3>
                {Object.keys(filters).length > 0 && (
                    <button
                        onClick={() => {
                            // Clear all
                            Object.keys(filters).forEach(k => onFilterChange(k, undefined));
                        }}
                        className="text-xs text-crm-secondary hover:text-crm-accent font-bold uppercase tracking-wider transition-colors"
                    >
                        Clear All
                    </button>
                )}
            </div>

            <div className="p-6 space-y-8">
                {/* System Views Mockup */}
                <div className="space-y-3">
                    <h4 className="text-xs font-bold text-crm-base/40 uppercase tracking-widest pl-1">Quick Views</h4>
                    <div className="space-y-1">
                        <button className="w-full text-left px-3 py-2.5 text-sm font-bold bg-crm-base/5 text-crm-base rounded-lg border-l-4 border-crm-accent shadow-sm transition-all">
                            All {schema.labelPlural}
                        </button>
                        <button className="w-full text-left px-3 py-2.5 text-sm text-crm-base/70 hover:bg-crm-base/5 hover:text-crm-base rounded-lg transition-colors font-medium">
                            My {schema.labelPlural}
                        </button>
                        <button className="w-full text-left px-3 py-2.5 text-sm text-crm-base/70 hover:bg-crm-base/5 hover:text-crm-base rounded-lg transition-colors font-medium">
                            Today's {schema.labelPlural}
                        </button>
                    </div>
                </div>

                <div className="border-t border-crm-base/10 pt-6 space-y-6">
                    <h4 className="text-xs font-bold text-crm-base/40 uppercase tracking-widest pl-1">Filter Records</h4>

                    {filterableFields.map(fieldId => (
                        <div key={fieldId} className="space-y-2">
                            <label className="text-xs font-bold text-crm-base/70 block pl-1">
                                {schema.fields[fieldId].label}
                            </label>
                            {renderFilterInput(fieldId)}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FilterSidebar;
