import React from 'react';
import { useNavigate } from 'react-router-dom';
import RecordForm from '../../ui-runtime/form/RecordForm';
import { useCreateController } from '../../features/form/useCreateController';
import { SchemaRegistry } from '../../core/schema/schemaRegistry';

const CreateLead = () => {
    const navigate = useNavigate();
    const schema = SchemaRegistry.getSchema('leads');

    const {
        formData,
        errors,
        isSaving,
        handleChange,
        handleSave
    } = useCreateController(
        schema,
        'leads',
        (newId) => navigate(`/sales/leads/${newId}`) // Navigate to detail page on success
    );

    return (
        <div className="h-full bg-white">
            <RecordForm
                data={formData}
                schema={schema}
                onChange={handleChange}
                onSave={handleSave}
                onCancel={() => navigate('/sales/leads')}
                isSaving={isSaving}
                errors={errors}
            />
        </div>
    );
};

export default CreateLead;
