import React, { useState } from 'react';
import ListView from '../../ui-runtime/list/ListView';
import FilterSidebar from '../../ui-runtime/list/FilterSidebar';
import { useListController } from '../../features/list/useListController';
import { updateRecord } from '../../core/actions/recordActions';
import { Plus, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Contacts = () => {
    const { columns, data, isLoading, schema, filters, onFilterChange } = useListController('contacts');
    const navigate = useNavigate();

    const handleUpdate = (rowId, changes) => {
        updateRecord('contacts', rowId, changes);
    };

    return (
        <div className="h-full flex flex-col bg-white overflow-hidden">
            {/* Main Content Container with Sidebar */}
            <div className="flex flex-1 h-full overflow-hidden">
                {/* Left Sidebar */}
                <FilterSidebar
                    schema={schema}
                    filters={filters}
                    onFilterChange={onFilterChange}
                />

                {/* Right Content Area */}
                <div className="flex-1 flex flex-col min-w-0 bg-white">
                    {/* List Toolbar */}
                    <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white z-10">
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">Contacts</h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                                <Download className="w-4 h-4" />
                                Import
                            </button>
                            <button
                                onClick={() => navigate('create')}
                                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                Create Contact
                            </button>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-6 overflow-hidden flex flex-col">
                        <ListView
                            columns={columns}
                            data={data}
                            isLoading={isLoading}
                            schema={schema}
                            onRowUpdate={handleUpdate}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contacts;
