import React, { useState } from 'react';
import RecordForm from '../../ui-runtime/form/RecordForm';
import { useCreateController } from '../../features/form/useCreateController';
import { SchemaRegistry } from '../../core/schema/schemaRegistry';
import { useNavigate } from 'react-router-dom';

const CreateRequest = () => {
    const navigate = useNavigate();
    const schema = SchemaRegistry.getSchema('requests');

    // Custom logic to set default status on create
    const {
        formData,
        errors,
        isSaving,
        handleChange,
        handleSave
    } = useCreateController(
        schema,
        'requests',
        () => navigate('/crm/requests')
    );

    // We want to force status to 'Submitted' if it's new
    // But useCreateController sets defaults from basic state.
    // We can just rely on the user picking type/desc and status defaulting if we set it in controller or let backend handle.
    // For frontend demo, let's inject it on save or preload it.
    // Simplest: Preload in mount. OR just let it be empty and display '-' if null. 
    // Actually, let's just use handleChange to set it initially if we can.
    // Or better, modify the handleSave wrappers.

    // Hack for demo: Pass a wrapped onChange to ensure status is set? 
    // Easier: Just initialize the form with status='Submitted'

    React.useEffect(() => {
        handleChange('status', 'Submitted');
    }, []); // Run once

    return (
        <div className="h-full bg-white">
            <div className="max-w-3xl mx-auto py-8 px-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Submit New Request</h1>
                <RecordForm
                    data={formData}
                    schema={schema}
                    onChange={handleChange}
                    onSave={handleSave}
                    onCancel={() => navigate('/crm/requests')}
                    isSaving={isSaving}
                    errors={errors}
                />
            </div>
        </div>
    );
};

export default CreateRequest;
