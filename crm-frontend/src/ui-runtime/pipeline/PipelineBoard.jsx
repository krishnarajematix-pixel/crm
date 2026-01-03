import React from 'react';
import PipelineColumn from './PipelineColumn';

const PipelineBoard = ({ data, stages, onDealMove }) => {
    return (
        <div className="flex h-full overflow-x-auto pb-4 px-6 items-start">
            {stages.map(stage => {
                const stageDeals = data.filter(deal => deal.stage === stage);
                return (
                    <PipelineColumn
                        key={stage}
                        stage={stage}
                        deals={stageDeals}
                        onDropDeal={onDealMove}
                    />
                );
            })}
        </div>
    );
};

export default PipelineBoard;
