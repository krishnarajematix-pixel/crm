import React, { useState } from 'react';
import RecordView from '../../ui-runtime/record/RecordView';
import RecordForm from '../../ui-runtime/form/RecordForm';
import { useRecordController } from '../../features/record/useRecordController';
import { useFormController } from '../../features/form/useFormController';

const LeadRecord = () => {
  const { data, schema, isLoading, recordId } = useRecordController('leads');
  const [isEditing, setIsEditing] = useState(false);

  // Form Controller handles the edit logic
  const {
    formData,
    errors,
    isSaving,
    handleChange,
    handleSave
  } = useFormController(
    data,
    schema,
    'leads',
    () => setIsEditing(false) // On success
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

  // Inject handleEdit into RecordView (using a wrapper or modifying RecordView props)
  // Since RecordView is generic, we can pass an onEdit prop if we add it, or just use a context.
  // For now, let's clone the RecordView or wrap it.
  // Easier: Pass onEdit to RecordView.

  return (
    <RecordView
      data={data}
      schema={schema}
      moduleName="leads"
      isLoading={isLoading}
      onEdit={() => setIsEditing(true)}
    />
  );
};

export default LeadRecord;
