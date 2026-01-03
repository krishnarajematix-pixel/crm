import { useState, useEffect } from 'react';
import { activityStore } from '../../core/activity/activityStore';
import ActivityItem from './ActivityItem';

const ActivityTimeline = ({ recordId }) => {
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        // Initial load
        setActivities(activityStore.getForRecord(recordId));

        // Subscribe to changes
        const unsubscribe = activityStore.subscribe(() => {
            setActivities(activityStore.getForRecord(recordId));
        });

        return () => unsubscribe();
    }, [recordId]);

    if (activities.length === 0) {
        return (
            <div className="py-8 text-center bg-gray-50 rounded-lg border border-gray-100 border-dashed">
                <p className="text-sm text-gray-500">No activities recorded yet.</p>
            </div>
        );
    }

    return (
        <div className="mt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Activity Timeline</h3>
            <div className="pl-2">
                {activities.map(activity => (
                    <ActivityItem key={activity.id} activity={activity} />
                ))}
            </div>
        </div>
    );
};

export default ActivityTimeline;
