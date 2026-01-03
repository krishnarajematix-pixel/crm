import { useState, useEffect } from 'react';
import { updateRecord } from '../../core/actions/recordActions';

export const useFormController = (initialData, schema, moduleName, onSaveSuccess) => {
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);

    // Initialize draft state when initialData loads
    useEffect(() => {
        if (initialData) {
            setFormData({ ...initialData }); // Shallow copy to avoid mutation
        }
    }, [initialData]);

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
            const success = updateRecord(moduleName, formData.id, formData);
            if (success && onSaveSuccess) {
                onSaveSuccess();
            }
        } catch (err) {
            console.error("Failed to save record:", err);
            // Handle error state if needed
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
