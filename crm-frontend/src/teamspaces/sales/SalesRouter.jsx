import { Routes, Route, Navigate } from 'react-router-dom';
import SalesModuleShell from './ModuleShell';

import Leads from './Leads';
import LeadRecord from './LeadRecord';
import CreateLead from './CreateLead';
import Deals from './Deals';
import DealRecord from './DealRecord';
import CreateDeal from './CreateDeal';
import Contacts from './Contacts';
import ContactRecord from './ContactRecord';
import CreateContact from './CreateContact';
import Accounts from './Accounts';
import AccountRecord from './AccountRecord';
import CreateAccount from './CreateAccount';

// Component Placeholders (internal to this router for now)
const SalesPlaceholder = ({ title }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
        <p className="text-gray-500">Manage your {title.toLowerCase()} here. Feature coming soon.</p>
    </div>
);

const SalesRouter = () => {
    return (
        <Routes>
            <Route element={<SalesModuleShell />}>
                <Route index element={<Navigate to="leads" replace />} />

                {/* Leads Routes */}
                <Route path="leads" element={<Leads />} />
                <Route path="leads/create" element={<CreateLead />} />
                <Route path="leads/:id" element={<LeadRecord />} />

                {/* Contacts Routes */}
                <Route path="contacts" element={<Contacts />} />
                <Route path="contacts/create" element={<CreateContact />} />
                <Route path="contacts/:id" element={<ContactRecord />} />

                {/* Deals Routes */}
                <Route path="deals" element={<Deals />} />
                <Route path="deals/create" element={<CreateDeal />} />
                <Route path="deals/:id" element={<DealRecord />} />

                {/* Accounts Routes */}
                <Route path="accounts" element={<Accounts />} />
                <Route path="accounts/create" element={<CreateAccount />} />
                <Route path="accounts/:id" element={<AccountRecord />} />

                <Route path="tasks" element={<SalesPlaceholder title="Tasks" />} />
                <Route path="meetings" element={<SalesPlaceholder title="Meetings" />} />
            </Route>
        </Routes>
    );
};

export default SalesRouter;
