import React from 'react';
import PipelineCard from './PipelineCard';

const PipelineColumn = ({ stage, deals, onDropDeal }) => {

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const dealId = e.dataTransfer.getData('text/plain');
        onDropDeal(dealId, stage);
    };

    const totalAmount = deals.reduce((sum, deal) => sum + (Number(deal.amount) || 0), 0);

    return (
        <div
            className="flex-shrink-0 w-80 flex flex-col h-full bg-crm-light/10 rounded-xl border border-crm-light/30 mr-4 last:mr-0 backdrop-blur-sm"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            {/* Column Header */}
            <div className="p-4 border-b border-crm-light/30 bg-crm-light/10">
                <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-crm-base">{stage}</h3>
                    <span className="bg-crm-light text-crm-base px-2 py-0.5 rounded-full text-xs font-bold">
                        {deals.length}
                    </span>
                </div>
                <p className="text-xs text-crm-dark font-medium">
                    ${totalAmount.toLocaleString()}
                </p>
            </div>

            {/* Droppable Area */}
            <div className="flex-1 p-3 overflow-y-auto space-y-3">
                {deals.map(deal => (
                    <PipelineCard key={deal.id} deal={deal} />
                ))}
            </div>
        </div>
    );
};

export default PipelineColumn;
