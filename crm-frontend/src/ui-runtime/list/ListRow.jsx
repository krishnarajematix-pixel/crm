import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import InlineCell from './InlineCell';

const ListRow = ({ row, columns, schema, onRowUpdate }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleRowClick = () => {
        // Navigate relative to current path (e.g., /sales/leads -> /sales/leads/123)
        // Check if current path ends with slash to avoid double slash
        const currentPath = location.pathname.endsWith('/') ? location.pathname : `${location.pathname}/`;
        navigate(`${currentPath}${row.id}`);
    };

    return (
        <tr
            onClick={handleRowClick}
            className="bg-white border-b hover:bg-gray-50/80 transition-colors group cursor-pointer"
        >
            <td className="w-4 p-4" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center">
                    <input
                        id={`checkbox-${row.id}`}
                        type="checkbox"
                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 focus:ring-2"
                    />
                    <label htmlFor={`checkbox-${row.id}`} className="sr-only">checkbox</label>
                </div>
            </td>
            {columns.map((col) => {
                const fieldDef = schema?.fields?.[col.fieldId];
                return (
                    <InlineCell
                        key={col.fieldId}
                        rowId={row.id}
                        fieldId={col.fieldId}
                        value={row[col.fieldId]}
                        fieldDef={fieldDef}
                        onSave={onRowUpdate}
                        isPrimary={col.isPrimary}
                    />
                );
            })}
        </tr>
    );
};

export default ListRow;
