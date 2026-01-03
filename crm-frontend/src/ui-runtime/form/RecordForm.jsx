import React from 'react';
import FormField from './FormField';
import { Save, X } from 'lucide-react';

const RecordForm = ({
    data,
    schema,
    onChange,
    onSave,
    onCancel,
    isSaving,
    errors = {}
}) => {
    if (!schema || !data) return null;

    return (
        <div className="flex flex-col h-full bg-white">
            {/* Form Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                    Edit {schema.label}
                </h2>
                <div className="flex items-center gap-3">
                    <button
                        onClick={onCancel}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
                    >
                        <X className="w-4 h-4" />
                        Cancel
                    </button>
                    <button
                        onClick={onSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-colors disabled:opacity-50"
                    >
                        <Save className="w-4 h-4" />
                        {isSaving ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </div>

            {/* Form Body */}
            <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
                <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    {schema.layout.sections.map((section) => (
                        <div key={section.id} className="mb-8 last:mb-0">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 mb-4">
                                {section.title}
                            </h3>
                            <div className={`grid gap-6 ${section.layout === 'two-column' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                                {section.fields.map(fieldId => {
                                    const fieldDef = schema.fields[fieldId];
                                    if (!fieldDef) return null;
                                    if (fieldDef.readOnly) return null; // Skip readonly fields in edit mode often, or render as display only. For now skip/disabled.

                                    return (
                                        <FormField
                                            key={fieldId}
                                            fieldDef={fieldDef}
                                            value={data[fieldId]}
                                            onChange={(val) => onChange(fieldId, val)}
                                            error={errors[fieldId]}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RecordForm;
