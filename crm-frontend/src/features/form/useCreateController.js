import { useState } from 'react';
import { createRecord } from '../../core/actions/recordActions';

export const useCreateController = (schema, moduleName, onSaveSuccess) => {
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);

    const handleChange = (fieldId, value) => {
        setFormData(prev => ({
            ...prev,
            [fieldId]: value
        }));

        // Clear error if exists
        if (errors[fieldId]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[fieldId];
                return newErrors;
            });
        }
    };

    const validate = () => {
        const newErrors = {};
        if (schema && schema.fields) {
            Object.keys(schema.fields).forEach(fieldId => {
                const fieldDef = schema.fields[fieldId];
                if (fieldDef.required && !formData[fieldId]) {
                    newErrors[fieldId] = 'This field is required';
                }
            });
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) return;

        setIsSaving(true);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 600));

        try {
            const newRecord = createRecord(moduleName, formData);
            if (newRecord && onSaveSuccess) {
                onSaveSuccess(newRecord.id);
            }
        } catch (err) {
            console.error("Failed to create record:", err);
        } finally {
            setIsSaving(false);
        }
    };

    return {
        formData,
        errors,
        isSaving,
        handleChange,
        handleSave
    };
};
