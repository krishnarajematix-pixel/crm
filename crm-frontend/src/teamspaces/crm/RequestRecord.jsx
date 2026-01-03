import React, { useState } from 'react';
import RecordView from '../../ui-runtime/record/RecordView';
import { useRecordController } from '../../features/record/useRecordController';
import { updateRecord } from '../../core/actions/recordActions';
import { CheckCircle, XCircle } from 'lucide-react';

const RequestRecord = () => {
    const { data, schema, isLoading, recordId } = useRecordController('requests');

    // Simple approvals simulation
    const handleApprove = () => {
        updateRecord('requests', recordId, { status: 'Approved', notes: 'Approved by System Admin' });
    };

    const handleReject = () => {
        updateRecord('requests', recordId, { status: 'Rejected', notes: 'Rejected: Info missing' });
    };

    if (isLoading) return <div className="p-12 text-center text-gray-500">Loading...</div>;
    if (!data) return <div className="p-12 text-center text-gray-500">Record not found</div>;

    // Custom Header Actions for Requests
    const renderActions = () => {
        if (data.status === 'Submitted' || data.status === 'Pending Approval') {
            return (
                <div className="flex gap-2">
                    <button onClick={handleApprove} className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-medium hover:bg-green-100">
                        <CheckCircle className="w-4 h-4" /> Approve
                    </button>
                    <button onClick={handleReject} className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-medium hover:bg-red-100">
                        <XCircle className="w-4 h-4" /> Reject
                    </button>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="relative">
            {/* Overlay custom actions into the view? Or just render above?
             RecordView doesn't easily accept custom actions yet. 
             We can modify RecordView to accept `renderActions` prop.
             Or just wrap it. 
         */}
            <div className="bg-white border-b border-gray-200 px-8 py-3 flex justify-end">
                {renderActions()}
            </div>
            <RecordView
                data={data}
                schema={schema}
                moduleName="requests"
                isLoading={isLoading}
            // no onEdit for requests generally, they are immutable after submit usually
            />
        </div>
    );
};

export default RequestRecord;
