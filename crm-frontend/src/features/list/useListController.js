import { useState, useEffect } from 'react';
import { appStore } from '../../core/state/store';
import { SchemaRegistry } from '../../core/schema/schemaRegistry';
import { EntityStore } from '../../core/state/entityStore';

// Temporary dummy data generator since we don't have a backend yet
const seedData = (moduleName) => {
    if (moduleName === 'leads') {
        return [
            { id: '1', firstName: 'Rajesh', lastName: 'Kumar', email: 'rajesh.kumar@reliance.com', company: 'Reliance Industries', status: 'New', annualRevenue: 50000000 },
            { id: '2', firstName: 'Priya', lastName: 'Sharma', email: 'priya.s@infosys.com', company: 'Infosys Ltd', status: 'Qualified', annualRevenue: 25000000 },
            { id: '3', firstName: 'Amit', lastName: 'Patel', email: 'amit.patel@tcs.com', company: 'Tata Consultancy Services', status: 'Contacted', annualRevenue: 30000000 },
            { id: '4', firstName: 'Sneha', lastName: 'Gupta', email: 'sneha.g@hdfc.com', company: 'HDFC Bank', status: 'Lost', annualRevenue: 15000000 },
            { id: '5', firstName: 'Vikram', lastName: 'Singh', email: 'vikram.singh@mahindra.com', company: 'Mahindra & Mahindra', status: 'New', annualRevenue: 18000000 },
        ];
    }
    if (moduleName === 'requests') {
        return [
            { id: 'Req-001', type: 'Access Request', description: 'Access to GST Filing Module', status: 'Submitted', notes: 'Urgent for Q3 filing' },
            { id: 'Req-002', type: 'Field Addition', description: 'Add "PAN Number" to Customer Profile', status: 'Approved', notes: 'Compliance requirement' },
            { id: 'Req-003', type: 'Data Correction', description: 'Update GSTIN for Vendor #405', status: 'Pending Approval', notes: '' },
        ];
    }
    if (moduleName === 'deals') {
        return [
            { id: '101', dealName: 'Reliance Annual Maintenance', amount: 5000000, stage: 'Discovery', closingDate: '2025-03-31' },
            { id: '102', dealName: 'Infosys Cloud Migration Phase 1', amount: 12000000, stage: 'Proposal', closingDate: '2025-04-15' },
            { id: '103', dealName: 'TCS Enterprise Licensing', amount: 7500000, stage: 'Negotiation', closingDate: '2025-02-28' },
            { id: '104', dealName: 'Start-up Bundle - Zomato', amount: 1500000, stage: 'Closed Won', closingDate: '2025-01-10' },
            { id: '105', dealName: 'Consulting - Adani Group', amount: 2500000, stage: 'Discovery', closingDate: '2025-05-20' },
        ];
    }
    if (moduleName === 'contacts') {
        return [
            { id: '201', firstName: 'Anjali', lastName: 'Desai', email: 'anjali.d@reliance.com', phone: '+91 98765 43210', accountName: 'Reliance Industries', title: 'VP of Sales' },
            { id: '202', firstName: 'Rahul', lastName: 'Mehta', email: 'rahul.m@infosys.com', phone: '+91 91234 56789', accountName: 'Infosys Ltd', title: 'CTO' },
            { id: '203', firstName: 'Kabir', lastName: 'Malhotra', email: 'kabir.m@zomato.com', phone: '+91 99887 76655', accountName: 'Zomato', title: 'Founder' }
        ];
    }
    if (moduleName === 'accounts') {
        return [
            { id: '301', accountName: 'Reliance Industries', industry: 'Conglomerate', website: 'www.ril.com', employees: 50000, annualRevenue: 500000000, owner: 'Rajesh Kumar' },
            { id: '302', accountName: 'Infosys Ltd', industry: 'Technology', website: 'www.infosys.com', employees: 250000, annualRevenue: 150000000, owner: 'Priya Sharma' },
            { id: '303', accountName: 'HDFC Bank', industry: 'Finance', website: 'www.hdfcbank.com', employees: 100000, annualRevenue: 200000000, owner: 'Sneha Gupta' }
        ];
    }
    return [];
};

export const useListController = (moduleName) => {
    const [data, setData] = useState([]);
    const [headers, setHeaders] = useState([]);
    const [schema, setSchema] = useState(null);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({});

    useEffect(() => {
        // 1. Load Schema
        const moduleSchema = SchemaRegistry.getSchema(moduleName);
        if (!moduleSchema) {
            console.error(`No schema found for module: ${moduleName}`);
            setLoading(false);
            return;
        }
        setSchema(moduleSchema);

        // 2. Prepare Headers from Schema
        // In a real app, this would come from ViewRegistry.createListView columns
        // For now, we'll just take the fields from the schema's layout or first first few fields
        const layoutFields = moduleSchema.layout.sections[0].fields;
        const columns = layoutFields.map(fieldId => ({
            fieldId,
            label: moduleSchema.fields[fieldId].label,
            isPrimary: fieldId === moduleSchema.titleField || fieldId === 'firstName' // approximate primary
        }));

        setHeaders(columns);

        // 3. Load Data from Store
        const updateData = () => {
            const state = appStore.getState();
            const moduleData = state.entities[moduleName];
            let records = [];

            if (moduleData && moduleData.allIds.length > 0) {
                records = EntityStore.getAll(moduleData);
            } else {
                const initialData = seedData(moduleName);
                if (initialData.length > 0) {
                    // In a real app we wouldn't mutate here repeatedly, but for mock this is fine
                    // We rely on the initial load mainly.
                    records = initialData;
                    // Only seed if store is truly empty is handled by store logic usually
                    // Fixing the seed logic loop: ONLY seed if we haven't already
                    const currentState = appStore.getState();
                    if (!currentState.entities[moduleName]?.allIds?.length) {
                        const newEntityState = EntityStore.addMany(currentState.entities[moduleName], initialData);
                        appStore.setState({
                            entities: {
                                ...currentState.entities,
                                [moduleName]: newEntityState
                            }
                        });
                    }
                }
            }

            // APPLY FILTERS
            if (Object.keys(filters).length > 0) {
                records = records.filter(record => {
                    return Object.entries(filters).every(([key, value]) => {
                        if (value === undefined || value === null || value === '') return true;
                        const recordValue = record[key];
                        if (recordValue === undefined || recordValue === null) return false;

                        // Case insensitive string match
                        if (typeof recordValue === 'string') {
                            return recordValue.toLowerCase().includes(value.toLowerCase());
                        }
                        // Exact match for others
                        return recordValue == value;
                    });
                });
            }

            setData(records);
            setLoading(false);
        };

        updateData();

        const unsubscribe = appStore.subscribe(updateData);
        return () => unsubscribe();
    }, [moduleName, filters]); // Re-run when filters change

    const handleFilterChange = (fieldId, value) => {
        setFilters(prev => ({
            ...prev,
            [fieldId]: value
        }));
    };

    return {
        columns: headers,
        data,
        schema,
        isLoading: loading,
        filters,
        onFilterChange: handleFilterChange
    };
};
