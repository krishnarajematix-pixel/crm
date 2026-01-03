import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from './AppShell';

// CRM Pages
import Home from '../teamspaces/crm/Home';
import Reports from '../teamspaces/crm/Reports';
import Analytics from '../teamspaces/crm/Analytics';
import MyRequests from '../teamspaces/crm/MyRequests';
import CreateRequest from '../teamspaces/crm/CreateRequest';
import RequestRecord from '../teamspaces/crm/RequestRecord';

// Sales Module
import SalesRouter from '../teamspaces/sales/SalesRouter';

export const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<AppShell />}>
                {/* CRM Routes */}
                <Route path="crm/home" element={<Home />} />
                <Route path="crm/reports" element={<Reports />} />
                <Route path="crm/analytics" element={<Analytics />} />
                <Route path="crm/requests" element={<MyRequests />} />
                <Route path="crm/requests/create" element={<CreateRequest />} />
                <Route path="crm/requests/:id" element={<RequestRecord />} />

                {/* Sales Routes (Delegated to SalesRouter) */}
                <Route path="sales/*" element={<SalesRouter />} />

                {/* Default Redirect */}
                <Route index element={<Navigate to="/crm/home" replace />} />
            </Route>
        </Routes>
    );
};
