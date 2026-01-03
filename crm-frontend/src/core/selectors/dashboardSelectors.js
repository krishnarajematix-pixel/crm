import { appStore } from '../state/store';
import { EntityStore } from '../state/entityStore';
import { activityStore } from '../activity/activityStore'; // Correctly import the instance

/**
 * Dashboard Selectors
 * Aggregates data for the Home Dashboard.
 */

export const getDashboardStats = () => {
    const state = appStore.getState();
    const leads = state.entities.leads ? EntityStore.getAll(state.entities.leads) : [];
    const deals = state.entities.deals ? EntityStore.getAll(state.entities.deals) : [];

    // KPI 1: Active Leads (Not Dead/Junk)
    const activeLeads = leads.filter(l => l.status !== 'Lost' && l.status !== 'Junk').length;

    // KPI 2: Open Deals Value
    // Filter deals that are not Closed Won or Closed Lost
    const openDeals = deals.filter(d => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost');
    const pipelineValue = openDeals.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);

    // KPI 3: Won Deals Count
    const wonDealsCount = deals.filter(d => d.stage === 'Closed Won').length;

    return {
        activeLeads,
        pipelineValue,
        wonDealsCount,
        openDealsCount: openDeals.length
    };
};

export const getRecentActivityFeed = (limit = 10) => {
    // Collect all activities from all records
    // This is expensive in a real app, but fine for in-memory
    const allActivities = [];
    const activitiesMap = activityStore.activities.byRecordId; // Access directly for now

    Object.keys(activitiesMap).forEach(recordId => {
        allActivities.push(...activitiesMap[recordId]);
    });

    // Sort by timestamp descending
    allActivities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    return allActivities.slice(0, limit);
};
