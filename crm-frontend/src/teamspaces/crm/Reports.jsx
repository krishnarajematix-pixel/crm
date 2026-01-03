import React, { useState } from 'react';
import { FileText, ArrowLeft, Play } from 'lucide-react';
import { ReportDefinitions } from '../../core/reports/reportDefinitions';
import { runReport } from '../../core/reports/reportEngine';
import ReportViewer from '../../ui-runtime/reports/ReportViewer';

const Reports = () => {
    const [selectedReport, setSelectedReport] = useState(null);
    const [reportResult, setReportResult] = useState(null);

    const handleRunReport = (report) => {
        setSelectedReport(report);
        const result = runReport(report);
        setReportResult(result);
    };

    const handleBack = () => {
        setSelectedReport(null);
        setReportResult(null);
    };

    if (selectedReport) {
        return (
            <div className="space-y-6 h-full flex flex-col">
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleBack}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{selectedReport.title}</h1>
                        <p className="text-sm text-gray-500">{selectedReport.description}</p>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex-1 overflow-hidden flex flex-col">
                    <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Report Results</span>
                        <div className="text-xs text-gray-500">
                            Generated at {new Date().toLocaleTimeString()}
                        </div>
                    </div>
                    <div className="flex-1 overflow-auto">
                        <ReportViewer report={selectedReport} result={reportResult} />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
                <p className="text-sm text-gray-500">Select a report to generate insights.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ReportDefinitions.map((report) => (
                    <div
                        key={report.id}
                        onClick={() => handleRunReport(report)}
                        className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md cursor-pointer transition-all group flex flex-col"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors">
                                <FileText className="w-6 h-6 text-indigo-600" />
                            </div>
                            <Play className="w-4 h-4 text-gray-300 group-hover:text-indigo-600 transition-colors" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{report.title}</h3>
                        <p className="text-sm text-gray-500 mb-4 flex-1">{report.description}</p>
                        <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
                            {report.module} Module
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Reports;
