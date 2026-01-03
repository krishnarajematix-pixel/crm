export const REPORT_TYPES = {
    SUMMARY: 'SUMMARY', // Grouped with counts/sums
    TABULAR: 'TABULAR'  // Simple list with filters
};

export const ReportDefinitions = [
    // Leads Reports
    {
        id: 'leads-by-status',
        title: 'Leads by Status',
        description: 'Count of leads grouped by their current status.',
        module: 'leads',
        type: REPORT_TYPES.SUMMARY,
        groupBy: 'status',
        columns: [
            { id: 'status', label: 'Status' },
            { id: 'count', label: 'Record Count' }
        ]
    },
    {
        id: 'active-leads',
        title: 'Active Leads List',
        description: 'List of all leads that are not lost or junk.',
        module: 'leads',
        type: REPORT_TYPES.TABULAR,
        filter: (record) => record.status !== 'Lost' && record.status !== 'Junk',
        columns: ['firstName', 'lastName', 'company', 'status', 'email']
    },

    // Deals Reports
    {
        id: 'revenue-by-stage',
        title: 'Revenue by Deal Stage',
        description: 'Total potential revenue broken down by deal stage.',
        module: 'deals',
        type: REPORT_TYPES.SUMMARY,
        groupBy: 'stage',
        aggregations: [
            { field: 'amount', type: 'SUM', label: 'Total Amount' },
            { field: 'id', type: 'COUNT', label: 'Deal Count' }
        ],
        columns: [
            { id: 'stage', label: 'Stage' },
            { id: 'count', label: 'Deal Count' },
            { id: 'amount', label: 'Total Amount' }
        ]
    },
    {
        id: 'high-value-deals',
        title: 'High Value Deals (> $50k)',
        description: 'Deals with an amount greater than $50,000.',
        module: 'deals',
        type: REPORT_TYPES.TABULAR,
        filter: (record) => Number(record.amount) > 50000,
        columns: ['dealName', 'amount', 'stage', 'closingDate']
    }
];
