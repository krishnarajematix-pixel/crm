import React from 'react';
import SectionRenderer from './SectionRenderer';
import { ArrowLeft, Edit2, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ActivityTimeline from '../activity/ActivityTimeline';

const RecordView = ({ data, schema, moduleName, isLoading, onEdit }) => {
    const navigate = useNavigate();

    if (isLoading) {
        return <div className="p-12 text-center text-gray-500">Loading record...</div>;
    }

    if (!data) {
        return (
            <div className="p-12 text-center">
                <h2 className="text-lg font-bold text-gray-900">Record not found</h2>
                <button
                    onClick={() => navigate('..')}
                    className="mt-4 text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                >
                    Go back to list
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-gray-50/50">
            {/* Record Header - Sticky */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('..')}
                            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </button>

                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 uppercase">
                                    {schema.label}
                                </span>
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 mt-1">
                                {data[schema.titleField] || 'Untitled Record'}
                                {schema.titleField === 'lastName' && data.firstName ? `, ${data.firstName}` : ''}
                            </h1>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={onEdit}
                                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-colors"
                            >
                                <Edit2 className="w-4 h-4" />
                                Edit
                            </button>
                            <button className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Record Content - Scrollable */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                    {schema.layout.sections.map(section => (
                        <SectionRenderer
                            key={section.id}
                            section={section}
                            fields={schema.fields}
                            data={data}
                        />
                    ))}

                    {/* Activity Timeline Section (Conceptual Location - usually right sidebar or bottom) */}
                    <div className="mt-8 border-t border-gray-200 pt-8">
                        <ActivityTimeline recordId={data.id} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecordView;
