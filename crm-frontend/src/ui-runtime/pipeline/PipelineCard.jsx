import React from 'react';
import { useNavigate } from 'react-router-dom';

const PipelineCard = ({ deal }) => {
    const navigate = useNavigate();

    const handleDragStart = (e) => {
        e.dataTransfer.setData('text/plain', deal.id);
        e.dataTransfer.effectAllowed = 'move';
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            onClick={() => navigate(`${deal.id}`)}
            className="bg-crm-cream/80 backdrop-blur-sm p-4 rounded-lg shadow-sm border border-crm-light/40 cursor-grab active:cursor-grabbing hover:shadow-md hover:border-crm-accent/50 transition-all mb-3 text-left"
        >
            <h4 className="text-sm font-bold text-crm-base mb-1">{deal.dealName}</h4>
            <div className="flex justify-between items-center text-xs text-crm-dark/80 font-medium">
                <span>${deal.amount?.toLocaleString()}</span>
                <span>{new Date(deal.closingDate).toLocaleDateString()}</span>
            </div>
        </div>
    );
};

export default PipelineCard;
