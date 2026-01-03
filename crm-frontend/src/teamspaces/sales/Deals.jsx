import React, { useState } from 'react';
import ListView from '../../ui-runtime/list/ListView';
import PipelineBoard from '../../ui-runtime/pipeline/PipelineBoard';
import FilterSidebar from '../../ui-runtime/list/FilterSidebar';
import { useListController } from '../../features/list/useListController';
import { updateRecord } from '../../core/actions/recordActions';
import { logStageChange } from '../../core/activity/activityFactory';
import { Plus, LayoutGrid, List as ListIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Deals = () => {
    const { columns, data, isLoading, schema, filters, onFilterChange } = useListController('deals');
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState('pipeline'); // Default to pipeline for deals

    const handleUpdate = (rowId, changes) => {
        updateRecord('deals', rowId, changes);
    };

    const handleStageMove = (dealId, newStage) => {
        const deal = data.find(d => d.id === dealId);
        if (deal && deal.stage !== newStage) {
            const oldStage = deal.stage;

            // 1. Update the record
            updateRecord('deals', dealId, { stage: newStage });

            // 2. Log specific stage change activity
            logStageChange(dealId, oldStage, newStage, 'Current User');
        }
    };

    // Extract stages from schema options
    const stages = schema?.fields?.stage?.options || [];

    return (
        <div className="h-full flex flex-col overflow-hidden">
            {/* Main Content Container with Sidebar */}
            <div className="flex flex-1 h-full overflow-hidden">
                {/* Left Sidebar */}
                <FilterSidebar
                    schema={schema}
                    filters={filters}
                    onFilterChange={onFilterChange}
                />

                {/* Right Content Area */}
                <div className="flex-1 flex flex-col min-w-0">
                    {/* Toolbar */}
                    <div className="px-8 py-5 border-b border-crm-base/10 flex items-center justify-between bg-white/60 backdrop-blur-md z-10 sticky top-0 shadow-sm">
                        <div>
                            <h1 className="text-2xl font-bold text-crm-base tracking-tight">Deals Pipeline</h1>
                            <p className="text-xs text-crm-base/50 font-medium mt-1">Manage your opportunities and revenue.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            {/* View Toggles */}
                            <div className="flex bg-crm-base/5 p-1.5 rounded-xl border border-crm-base/5">
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-md text-crm-accent' : 'text-crm-base/40 hover:text-crm-base'}`}
                                >
                                    <ListIcon className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setViewMode('pipeline')}
                                    className={`p-2 rounded-lg transition-all ${viewMode === 'pipeline' ? 'bg-white shadow-md text-crm-accent' : 'text-crm-base/40 hover:text-crm-base'}`}
                                >
                                    <LayoutGrid className="w-5 h-5" />
                                </button>
                            </div>

                            <button
                                onClick={() => navigate('create')}
                                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-crm-accent to-crm-secondary text-white rounded-xl text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                            >
                                <Plus className="w-5 h-5" />
                                New Deal
                            </button>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 overflow-hidden flex flex-col relative bg-white/30">
                        {viewMode === 'list' ? (
                            <div className="p-6 h-full">
                                <ListView
                                    columns={columns}
                                    data={data}
                                    isLoading={isLoading}
                                    schema={schema}
                                    onRowUpdate={handleUpdate}
                                />
                            </div>
                        ) : (
                            <div className="h-full overflow-hidden pt-6">
                                {/* Horizontal Scroll Container handled by Board */}
                                <PipelineBoard
                                    data={data}
                                    stages={stages}
                                    onDealMove={handleStageMove}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Deals;
