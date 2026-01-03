import { appStore } from '../state/store';
import { EntityStore } from '../state/entityStore';
import { REPORT_TYPES } from './reportDefinitions';

/**
 * Executes a report definition against the current application state.
 */
export const runReport = (reportDef) => {
    const state = appStore.getState();
    const moduleState = state.entities[reportDef.module];

    if (!moduleState) {
        return { headers: [], rows: [] };
    }

    let records = EntityStore.getAll(moduleState);

    // 1. Apply Filters
    if (reportDef.filter) {
        records = records.filter(reportDef.filter);
    }

    // 2. Process based on Type
    if (reportDef.type === REPORT_TYPES.TABULAR) {
        // Just map to columns if strictly defined, or return all
        // For tabular, we might want to just return the raw records, but let's format them a bit if needed
        return {
            type: REPORT_TYPES.TABULAR,
            data: records,
            columns: reportDef.columns // Simple list of field IDs
        };
    }

    if (reportDef.type === REPORT_TYPES.SUMMARY) {
        // Grouping Logic
        const groups = {};

        records.forEach(record => {
            const groupKey = record[reportDef.groupBy] || 'Unassigned';
            if (!groups[groupKey]) {
                groups[groupKey] = [];
            }
            groups[groupKey].push(record);
        });

        // Aggregation Logic
        const rows = Object.keys(groups).map(groupKey => {
            const groupRecords = groups[groupKey];
            const row = { [reportDef.groupBy]: groupKey };

            // Default Count
            row['count'] = groupRecords.length;

            // Custom Aggregations (SUM, AVG, etc.)
            if (reportDef.aggregations) {
                reportDef.aggregations.forEach(agg => {
                    if (agg.type === 'SUM') {
                        const sum = groupRecords.reduce((acc, r) => acc + (Number(r[agg.field]) || 0), 0);
                        row[agg.field] = sum; // e.g. row['amount'] = 123000
                    }
                    if (agg.type === 'COUNT') {
                        row[agg.field] = groupRecords.length;
                    }
                });
            }

            return row;
        });

        return {
            type: REPORT_TYPES.SUMMARY,
            data: rows,
            columns: reportDef.columns // Array of objects {id, label}
        };
    }

    return { data: [], columns: [] };
};
