import React from 'react';
import ListHeader from './ListHeader';
import ListRow from './ListRow';

const ListView = ({ columns, data, isLoading, schema, onRowUpdate }) => {
    if (isLoading) {
        return <div className="p-8 text-center text-gray-500">Loading module data...</div>;
    }

    if (!columns || columns.length === 0) {
        return <div className="p-8 text-center text-gray-500">No columns defined for this view.</div>;
    }

    return (
        <div className="relative overflow-x-auto shadow-sm sm:rounded-lg border border-crm-light/30 bg-crm-cream/40 backdrop-blur-sm">
            <table className="w-full text-sm text-left text-crm-base/70">
                <ListHeader columns={columns} />
                <tbody>
                    {data && data.length > 0 ? (
                        data.map((row) => (
                            <ListRow
                                key={row.id}
                                row={row}
                                columns={columns}
                                schema={schema}
                                onRowUpdate={onRowUpdate}
                            />
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-crm-dark/50">
                                <div className="flex flex-col items-center justify-center">
                                    <span className="mb-2 text-2xl opacity-50">📭</span>
                                    <p>No records found.</p>
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ListView;
