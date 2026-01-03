import React from 'react';
import { useNavigate } from 'react-router-dom';
import RecordForm from '../../ui-runtime/form/RecordForm';
import { useCreateController } from '../../features/form/useCreateController';
import { SchemaRegistry } from '../../core/schema/schemaRegistry';

const CreateDeal = () => {
    const navigate = useNavigate();
    const schema = SchemaRegistry.getSchema('deals');

    const {
        formData,
        errors,
        isSaving,
        handleChange,
        handleSave
    } = useCreateController(
        schema,
        'deals',
        (newId) => navigate(`/sales/deals/${newId}`)
    );

    return (
        <div className="h-full bg-white">
            <RecordForm
                data={formData}
                schema={schema}
                onChange={handleChange}
                onSave={handleSave}
                onCancel={() => navigate('/sales/deals')}
                isSaving={isSaving}
                errors={errors}
            />
        </div>
    );
};

export default CreateDeal;
