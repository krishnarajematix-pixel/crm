import React from 'react';
import ListView from '../../ui-runtime/list/ListView';
import { useListController } from '../../features/list/useListController';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MyRequests = () => {
    const { columns, data, isLoading } = useListController('requests');
    const navigate = useNavigate();

    return (
        <div className="h-full flex flex-col bg-white">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">My Requests</h1>
                    <p className="text-sm text-gray-500 mt-1">Track internal workflow requests.</p>
                </div>
                <button
                    onClick={() => navigate('create')}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    New Request
                </button>
            </div>

            <div className="flex-1 p-6 overflow-hidden flex flex-col">
                <ListView
                    columns={columns}
                    data={data}
                    isLoading={isLoading}
                />
            </div>
        </div>
    );
};

export default MyRequests;
