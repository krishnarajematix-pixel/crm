import React, { useState } from 'react';
import RecordView from '../../ui-runtime/record/RecordView';
import RecordForm from '../../ui-runtime/form/RecordForm';
import { useRecordController } from '../../features/record/useRecordController';
import { useFormController } from '../../features/form/useFormController';
import { Building2, Users, Briefcase } from 'lucide-react';

// Specialized view for Accounts to show related lists (Tabbed View Mockup)
const AccountRelatedLists = () => {
    // This would typically query the store for related records
    // For now we just show a mockup of what the layout implies
    return (
        <div className="mt-8 border-t border-gray-200 pt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Related Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-2 mb-4">
                        <Users className="w-5 h-5 text-gray-400" />
                        <h4 className="font-semibold text-gray-800">Contacts (3)</h4>
                    </div>
                    {/* Mock List */}
                    <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg text-sm flex justify-between">
                            <span>Alice Johnson</span>
                            <span className="text-gray-500">VP Sales</span>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg text-sm flex justify-between">
                            <span>John Doe</span>
                            <span className="text-gray-500">Manager</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-2 mb-4">
                        <Briefcase className="w-5 h-5 text-gray-400" />
                        <h4 className="font-semibold text-gray-800">Deals (2)</h4>
                    </div>
                    <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg text-sm flex justify-between">
                            <span>Q1 License Deal</span>
                            <span className="font-medium text-green-600">$50,000</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


const AccountRecord = () => {
    const { data, schema, isLoading } = useRecordController('accounts');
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
        'accounts',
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
        <div>
            <RecordView
                data={data}
                schema={schema}
                moduleName="accounts"
                isLoading={isLoading}
                onEdit={() => setIsEditing(true)}
            />
            <div className="max-w-7xl mx-auto px-6 pb-12">
                <AccountRelatedLists />
            </div>
        </div>
    );
};

export default AccountRecord;
