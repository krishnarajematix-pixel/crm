import React, { useState } from 'react';
import RecordView from '../../ui-runtime/record/RecordView';
import RecordForm from '../../ui-runtime/form/RecordForm';
import { useRecordController } from '../../features/record/useRecordController';
import { useFormController } from '../../features/form/useFormController';

const ContactRecord = () => {
    const { data, schema, isLoading } = useRecordController('contacts');
    const [isEditing, setIsEditing] = useState(false);

    const {
        formData,
        errors,
        isSaving,
        handleChange,
        handleSave
    } = useFormController(
        data,
        schema,
        'contacts',
        () => setIsEditing(false)
    );

    if (isLoading) return <div className="p-12 text-center text-gray-500">Loading...</div>;
    if (!data) return <div className="p-12 text-center text-gray-500">Record not found</div>;

    if (isEditing) {
        return (
            <RecordForm
                data={formData}
                schema={schema}
                onChange={handleChange}
                onSave={handleSave}
                onCancel={() => setIsEditing(false)}
                isSaving={isSaving}
                errors={errors}
            />
        );
    }

    return (
        <RecordView
            data={data}
            schema={schema}
            moduleName="contacts"
            isLoading={isLoading}
            onEdit={() => setIsEditing(true)}
        />
    );
};

export default ContactRecord;
