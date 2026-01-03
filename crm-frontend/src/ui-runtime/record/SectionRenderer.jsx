import React from 'react';
import FieldRenderer from './FieldRenderer';

const SectionRenderer = ({ section, fields, data }) => {
    if (!section) return null;

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
            <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                    {section.title}
                </h3>
            </div>
            <div className="p-6">
                <div className={`grid gap-6 ${section.layout === 'two-column' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                    {section.fields.map(fieldId => {
                        const fieldDef = fields[fieldId];
                        const value = data[fieldId];
                        return (
                            <div key={fieldId} className="border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                                <FieldRenderer fieldDef={fieldDef} value={value} />
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default SectionRenderer;
