import React from 'react';
import { useNavigate } from 'react-router-dom';
import RecordForm from '../../ui-runtime/form/RecordForm';
import { useCreateController } from '../../features/form/useCreateController';
import { SchemaRegistry } from '../../core/schema/schemaRegistry';

const CreateAccount = () => {
    const navigate = useNavigate();
    const schema = SchemaRegistry.getSchema('accounts');

    const {
        formData,
        errors,
        isSaving,
        handleChange,
        handleSave
    } = useCreateController(
        schema,
        'accounts',
        (newId) => navigate(`/sales/accounts/${newId}`)
    );

    return (
        <div className="h-full bg-white">
            <RecordForm
                data={formData}
                schema={schema}
                onChange={handleChange}
                onSave={handleSave}
                onCancel={() => navigate('/sales/accounts')}
                isSaving={isSaving}
                errors={errors}
            />
        </div>
    );
};

export default CreateAccount;
