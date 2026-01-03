import React from 'react';
import { useNavigate } from 'react-router-dom';
import RecordForm from '../../ui-runtime/form/RecordForm';
import { useCreateController } from '../../features/form/useCreateController';
import { SchemaRegistry } from '../../core/schema/schemaRegistry';

const CreateContact = () => {
    const navigate = useNavigate();
    const schema = SchemaRegistry.getSchema('contacts');

    const {
        formData,
        errors,
        isSaving,
        handleChange,
        handleSave
    } = useCreateController(
        schema,
        'contacts',
        (newId) => navigate(`/sales/contacts/${newId}`)
    );

    return (
        <div className="h-full bg-white">
            <RecordForm
                data={formData}
                schema={schema}
                onChange={handleChange}
                onSave={handleSave}
                onCancel={() => navigate('/sales/contacts')}
                isSaving={isSaving}
                errors={errors}
            />
        </div>
    );
};

export default CreateContact;
