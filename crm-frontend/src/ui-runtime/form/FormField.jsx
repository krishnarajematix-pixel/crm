import React from 'react';
import { FieldTypes } from '../../core/schema/fieldRegistry';

const FormField = ({ fieldDef, value, onChange, error }) => {
    if (!fieldDef) return null;

    const handleChange = (e) => {
        // Handle specific input types if needed (e.g., checkbox)
        onChange(e.target.value);
    };

    const renderInput = () => {
        switch (fieldDef.type) {
            case FieldTypes.TEXT:
            case FieldTypes.EMAIL:
            case FieldTypes.URL:
            case FieldTypes.PHONE:
                return (
                    <input
                        type={fieldDef.type === FieldTypes.EMAIL ? 'email' : 'text'}
                        value={value || ''}
                        onChange={handleChange}
                        maxLength={fieldDef.defaultProps?.maxLength}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                        disabled={fieldDef.readOnly}
                    />
                );

            case FieldTypes.NUMBER:
            case FieldTypes.CURRENCY:
                return (
                    <div className="relative rounded-md shadow-sm">
                        {fieldDef.type === FieldTypes.CURRENCY && (
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                <span className="text-gray-500 sm:text-sm">$</span>
                            </div>
                        )}
                        <input
                            type="number" // fallback usually text for currency formatting but number for raw
                            value={value || ''}
                            onChange={handleChange}
                            className={`block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2 ${fieldDef.type === FieldTypes.CURRENCY ? 'pl-7' : ''}`}
                            disabled={fieldDef.readOnly}
                        />
                    </div>
                );

            case FieldTypes.PICKLIST:
                return (
                    <select
                        value={value || ''}
                        onChange={handleChange}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                        disabled={fieldDef.readOnly}
                    >
                        <option value="">Select...</option>
                        {/* Handle options from direct definition or defaultProps */}
                        {(fieldDef.options || fieldDef.defaultProps?.options || []).map((opt) => (
                            <option key={opt} value={opt}>
                                {opt}
                            </option>
                        ))}
                    </select>
                );

            case FieldTypes.DATE:
                return (
                    <input
                        type="date"
                        value={value || ''}
                        onChange={handleChange}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                        disabled={fieldDef.readOnly}
                    />
                );

            default:
                return (
                    <input
                        type="text"
                        value={value || ''}
                        onChange={handleChange}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2 text-gray-400"
                        disabled={true}
                        placeholder="Field type not supported yet"
                    />
                );
        }
    };

    return (
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {fieldDef.label} {fieldDef.required && <span className="text-red-500">*</span>}
            </label>
            {renderInput()}
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
};

export default FormField;
