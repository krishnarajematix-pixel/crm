import React from 'react';
import { REPORT_TYPES } from '../../core/reports/reportDefinitions';

const ReportViewer = ({ report, result }) => {
    if (!result || !result.data) {
        return <div className="p-8 text-center text-gray-500">No data available</div>;
    }

    const { type, data, columns } = result;

    // Helper to format values
    const formatValue = (key, value) => {
        if (key === 'amount' || key === 'annualRevenue') {
            return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
        }
        return value;
    };

    if (type === REPORT_TYPES.SUMMARY) {
        return (
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {columns.map(col => (
                                <th key={col.id} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.map((row, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                                {columns.map(col => (
                                    <td key={col.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {formatValue(col.id, row[col.id])}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    if (type === REPORT_TYPES.TABULAR) {
        return (
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {columns.map(colId => (
                                <th key={colId} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    {colId // Ideally fetch label from schema, but simplifying for now 
                                        .replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.map((row) => (
                            <tr key={row.id} className="hover:bg-gray-50">
                                {columns.map(colId => (
                                    <td key={colId} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {formatValue(colId, row[colId])}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    return <div>Unsupported Report Type</div>;
};

export default ReportViewer;
