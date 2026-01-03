import React from 'react';
import { ActivityTypes } from '../../core/activity/activityTypes';
import { User, Edit2, ArrowRight } from 'lucide-react';

const ActivityItem = ({ activity }) => {
    const getIcon = () => {
        switch (activity.type) {
            case ActivityTypes.UPDATED: return <Edit2 className="w-4 h-4 text-orange-600" />;
            case ActivityTypes.STAGE_CHANGE: return <ArrowRight className="w-4 h-4 text-green-600" />;
            default: return <User className="w-4 h-4 text-gray-500" />;
        }
    };

    const getBgColor = () => {
        switch (activity.type) {
            case ActivityTypes.UPDATED: return 'bg-orange-100';
            case ActivityTypes.STAGE_CHANGE: return 'bg-green-100';
            default: return 'bg-gray-100';
        }
    };

    const formatTime = (isoString) => {
        const date = new Date(isoString);
        return date.toLocaleString();
    };

    return (
        <div className="flex gap-4 pb-8 relative last:pb-0">
            {/* Timeline Line */}
            <div className="absolute top-8 left-4 bottom-0 w-px bg-gray-200 last:hidden"></div>

            {/* Icon */}
            <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getBgColor()}`}>
                {getIcon()}
            </div>

            {/* Content */}
            <div className="flex-1 pt-1">
                <p className="text-sm text-gray-900">
                    <span className="font-semibold">{activity.actor}</span> {activity.message}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                    {formatTime(activity.timestamp)}
                </p>
            </div>
        </div>
    );
};

export default ActivityItem;
