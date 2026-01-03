import React, { useState, useRef, useEffect } from 'react';
import { FieldTypes } from '../../core/schema/fieldRegistry';

const InlineCell = ({
    rowId,
    fieldId,
    value,
    fieldDef,
    onSave,
    isPrimary
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(value);
    const inputRef = useRef(null);

    // If no field definition (e.g. system field), just render text
    if (!fieldDef || fieldDef.readOnly) {
        return (
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                <span className={isPrimary ? "font-medium text-indigo-600 group-hover:underline" : ""}>
                    {value}
                </span>
            </td>
        );
    }

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleClick = (e) => {
        e.stopPropagation(); // Prevent row navigation
        setIsEditing(true);
        setEditValue(value);
    };

    const handleBlur = () => {
        setIsEditing(false);
        if (editValue !== value) {
            onSave(rowId, { [fieldId]: editValue });
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            inputRef.current.blur();
        } else if (e.key === 'Escape') {
            setEditValue(value);
            setIsEditing(false);
        }
    };

    const isPicklist = fieldDef.type === FieldTypes.PICKLIST;

    return (
        <td
            className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 cursor-cell hover:bg-gray-100 relative"
            onClick={handleClick}
        >
            {isEditing ? (
                isPicklist ? (
                    <select
                        ref={inputRef}
                        value={editValue || ''}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-1 -m-1"
                    >
                        <option value="">Select...</option>
                        {(fieldDef.options || fieldDef.defaultProps?.options || []).map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                ) : (
                    <input
                        ref={inputRef}
                        type={fieldDef.type === FieldTypes.NUMBER || fieldDef.type === FieldTypes.CURRENCY ? "number" : "text"}
                        value={editValue || ''}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-1 -m-1"
                    />
                )
            ) : (
                <div className="w-full h-full min-h-[20px] flex items-center">
                    <span className={isPrimary ? "font-medium text-indigo-600 group-hover:underline" : "border-b border-transparent hover:border-gray-300 hover:border-dashed"}>
                        {value}
                    </span>
                    {/* Visual hint for editable cells */}
                    <div className="w-2 h-2 ml-auto rounded-full bg-transparent group-hover:bg-gray-200"></div>
                </div>
            )}
        </td>
    );
};

export default InlineCell;
