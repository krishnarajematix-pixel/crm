import { FieldTypes } from './fieldRegistry';
import { LayoutEngine } from './layoutEngine';

/**
 * Schema Registry
 * Central repository of module schemas.
 * UI should read this to know what to render.
 */

const leadsSchema = {
    module: 'leads',
    label: 'Leads',
    labelPlural: 'Leads',
    primaryKey: 'id',
    titleField: 'lastName',

    fields: {
        id: { type: FieldTypes.TEXT, label: 'Lead ID', readOnly: true },
        firstName: { type: FieldTypes.TEXT, label: 'First Name', required: true },
        lastName: { type: FieldTypes.TEXT, label: 'Last Name', required: true },
        email: { type: FieldTypes.EMAIL, label: 'Email' },
        company: { type: FieldTypes.TEXT, label: 'Company' },
        status: {
            type: FieldTypes.PICKLIST,
            label: 'Lead Status',
            options: ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Won', 'Lost', 'Junk']
        },
        annualRevenue: { type: FieldTypes.CURRENCY, label: 'Annual Revenue' }
    },

    layout: LayoutEngine.createPageLayout('leads-standard', 'Standard Layout', [
        LayoutEngine.createSection('basic-info', 'Lead Information', 'two-column', [
            'firstName', 'lastName', 'email', 'company', 'status', 'annualRevenue'
        ])
    ])
};

const dealsSchema = {
    module: 'deals',
    label: 'Deals',
    labelPlural: 'Deals',
    primaryKey: 'id',
    titleField: 'dealName',

    fields: {
        id: { type: FieldTypes.TEXT, label: 'Deal ID', readOnly: true },
        dealName: { type: FieldTypes.TEXT, label: 'Deal Name', required: true },
        amount: { type: FieldTypes.CURRENCY, label: 'Amount' },
        stage: {
            type: FieldTypes.PICKLIST,
            label: 'Stage',
            options: ['Discovery', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost']
        },
        closingDate: { type: FieldTypes.DATE, label: 'Closing Date' }
    },

    layout: LayoutEngine.createPageLayout('deals-standard', 'Standard Layout', [
        LayoutEngine.createSection('deal-info', 'Deal Details', 'two-column', [
            'dealName', 'amount', 'stage', 'closingDate'
        ])
    ])
};

export const SchemaRegistry = {
    leads: leadsSchema,
    deals: dealsSchema,
    contacts: {
        module: 'contacts',
        label: 'Contacts',
        labelPlural: 'Contacts',
        primaryKey: 'id',
        titleField: 'lastName',
        fields: {
            id: { type: FieldTypes.TEXT, label: 'Contact ID', readOnly: true },
            firstName: { type: FieldTypes.TEXT, label: 'First Name', required: true },
            lastName: { type: FieldTypes.TEXT, label: 'Last Name', required: true },
            email: { type: FieldTypes.EMAIL, label: 'Email' },
            phone: { type: FieldTypes.PHONE, label: 'Phone' },
            accountName: { type: FieldTypes.TEXT, label: 'Account Name' },
            title: { type: FieldTypes.TEXT, label: 'Title' },
            department: { type: FieldTypes.TEXT, label: 'Department' }
        },
        layout: LayoutEngine.createPageLayout('contacts-standard', 'Standard Layout', [
            LayoutEngine.createSection('basic-info', 'Contact Information', 'two-column', [
                'firstName', 'lastName', 'email', 'phone', 'accountName', 'title', 'department'
            ])
        ])
    },
    accounts: {
        module: 'accounts',
        label: 'Accounts',
        labelPlural: 'Accounts',
        primaryKey: 'id',
        titleField: 'accountName',
        fields: {
            id: { type: FieldTypes.TEXT, label: 'Account ID', readOnly: true },
            accountName: { type: FieldTypes.TEXT, label: 'Account Name', required: true },
            industry: {
                type: FieldTypes.PICKLIST,
                label: 'Industry',
                options: ['Technology', 'Finance', 'Manufacturing', 'Retail', 'Healthcare', 'Consulting']
            },
            website: { type: FieldTypes.URL, label: 'Website' },
            employees: { type: FieldTypes.NUMBER, label: 'Employees' },
            annualRevenue: { type: FieldTypes.CURRENCY, label: 'Annual Revenue' },
            owner: { type: FieldTypes.TEXT, label: 'Account Owner' }
        },
        layout: LayoutEngine.createPageLayout('accounts-standard', 'Standard Layout', [
            LayoutEngine.createSection('basic-info', 'Account Information', 'two-column', [
                'accountName', 'industry', 'website', 'employees', 'annualRevenue', 'owner'
            ])
        ])
    },
    requests: {
        module: 'requests',
        label: 'My Requests',
        labelPlural: 'Requests',
        primaryKey: 'id',
        titleField: 'type',
        fields: {
            id: { type: FieldTypes.TEXT, label: 'Request ID', readOnly: true },
            type: {
                type: FieldTypes.PICKLIST,
                label: 'Request Type',
                required: true,
                options: ['Access Request', 'Field Addition', 'Data Correction', 'Feature Request']
            },
            description: { type: FieldTypes.TEXTAREA, label: 'Description', required: true },
            status: {
                type: FieldTypes.PICKLIST,
                label: 'Status',
                readOnly: true,
                options: ['Submitted', 'Pending Approval', 'Approved', 'Rejected']
            },
            notes: { type: FieldTypes.TEXTAREA, label: 'Approver Notes', readOnly: true }
        },
        layout: LayoutEngine.createPageLayout('requests-standard', 'Standard Layout', [
            LayoutEngine.createSection('request-info', 'Request Details', 'two-column', [
                'type', 'status', 'description', 'notes'
            ])
        ])
    },

    getSchema: (moduleName) => {
        return SchemaRegistry[moduleName] || null;
    }
};
