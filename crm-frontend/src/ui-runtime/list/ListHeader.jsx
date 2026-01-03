import React from 'react';

const ListHeader = ({ columns }) => {
    return (
        <thead className="bg-crm-base/5 border-b border-crm-base/10 text-crm-base">
            <tr>
                <th scope="col" className="p-4 w-4">
                    <div className="flex items-center">
                        <input
                            id="checkbox-all"
                            type="checkbox"
                            className="w-4 h-4 text-crm-base bg-crm-cream/50 border-crm-light rounded focus:ring-crm-accent focus:ring-2"
                        />
                        <label htmlFor="checkbox-all" className="sr-only">checkbox</label>
                    </div>
                </th>
                {columns.map((col) => (
                    <th
                        key={col.fieldId}
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-bold text-crm-dark/70 uppercase tracking-wider cursor-pointer hover:bg-crm-light/30 transition-colors"
                        style={{ width: col.width }}
                    >
                        <div className="flex items-center gap-1">
                            {col.label}
                        </div>
                    </th>
                ))}
            </tr>
        </thead>
    );
};

export default ListHeader;
