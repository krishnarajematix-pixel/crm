import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Users, Menu, Bell, Settings, Search, ChevronDown, PieChart, Inbox, Contact, Building2, Briefcase, CheckSquare, Calendar } from 'lucide-react';

export const AppShell = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname.startsWith(path)
      ? 'bg-crm-primary/10 text-crm-base border-r-4 border-crm-dark font-semibold'
      : 'text-crm-base/80 hover:bg-crm-primary/5 hover:text-crm-base font-medium';
  };

  return (
    <div className="flex h-screen bg-crm-cream font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-crm-base/10 flex-col hidden md:flex transition-all duration-300 shadow-xl z-20">
        <div className="h-16 flex items-center px-6 border-b border-crm-base/10 bg-white text-crm-base">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-crm-base rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="text-xl font-bold tracking-wide text-crm-base">EMATIX CRM</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-6 overflow-y-auto section-scrollbar bg-white">
          <div>
            <div className="text-xs font-bold text-crm-base/50 uppercase tracking-wider mb-4 px-2 mt-2">
              CRM Overview
            </div>
            <div className="space-y-1">
              <Link to="/crm/home" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/crm/home')}`}>
                <LayoutDashboard className="mr-3 h-5 w-5" />
                Home
              </Link>
              <Link to="/crm/reports" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/crm/reports')}`}>
                <FileText className="mr-3 h-5 w-5" />
                Reports
              </Link>
              <Link to="/crm/analytics" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/crm/analytics')}`}>
                <PieChart className="mr-3 h-5 w-5" />
                Analytics
              </Link>
              <Link to="/crm/requests" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/crm/requests')}`}>
                <Inbox className="mr-3 h-5 w-5" />
                My Requests
              </Link>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-crm-base/50 uppercase tracking-wider mb-4 px-2">
              Sales Pipeline
            </div>
            <div className="space-y-1">
              <Link to="/sales/leads" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/sales/leads')}`}>
                <Users className="mr-3 h-5 w-5" />
                Leads
              </Link>
              <Link to="/sales/contacts" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/sales/contacts')}`}>
                <Contact className="mr-3 h-5 w-5" />
                Contacts
              </Link>
              <Link to="/sales/accounts" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/sales/accounts')}`}>
                <Building2 className="mr-3 h-5 w-5" />
                Accounts
              </Link>
              <Link to="/sales/deals" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/sales/deals')}`}>
                <Briefcase className="mr-3 h-5 w-5" />
                Deals
              </Link>
              <Link to="/sales/tasks" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/sales/tasks')}`}>
                <CheckSquare className="mr-3 h-5 w-5" />
                Tasks
              </Link>
              <Link to="/sales/meetings" className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive('/sales/meetings')}`}>
                <Calendar className="mr-3 h-5 w-5" />
                Meetings
              </Link>
            </div>
          </div>
        </nav>

        <div className="p-4 border-t border-crm-base/10 bg-gray-50/50">
          <button className="flex items-center w-full px-2 py-2 text-sm font-medium text-crm-base rounded-lg hover:bg-crm-primary/10 transition-colors">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Raj"
              alt="User"
              className="h-9 w-9 rounded-full bg-crm-light ring-2 ring-white shadow-sm"
            />
            <div className="ml-3 text-left">
              <p className="text-sm font-bold text-crm-base">Rajesh Kumar</p>
              <p className="text-xs text-crm-base/60">admin@ematix.com</p>
            </div>
            <ChevronDown className="ml-auto h-4 w-4 text-crm-base/40" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-white/40">
        {/* Top Header */}
        <header className="h-16 bg-white/60 backdrop-blur-md border-b border-crm-base/10 flex items-center justify-between px-6 z-10 sticky top-0 shadow-sm">
          <div className="flex items-center flex-1">
            <button className="md:hidden p-2 -ml-2 mr-2 rounded-md text-crm-base/60 hover:text-crm-base hover:bg-crm-light/20">
              <Menu className="h-6 w-6" />
            </button>
            <div className="max-w-md w-full relative hidden lg:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-crm-base/40" />
              </div>
              <input
                type="text"
                placeholder="Search leads, deals, reports..."
                className="block w-full pl-10 pr-3 py-2 border border-crm-base/20 rounded-lg leading-5 bg-white/50 placeholder-crm-base/40 focus:outline-none focus:bg-white focus:ring-1 focus:ring-crm-accent focus:border-crm-accent sm:text-sm transition-all duration-200 text-crm-base font-medium"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full text-crm-base/60 hover:text-crm-dark hover:bg-crm-accent/10 transition-colors duration-200 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-crm-secondary ring-2 ring-white"></span>
            </button>
            <button className="p-2 rounded-full text-crm-base/60 hover:text-crm-dark hover:bg-crm-accent/10 transition-colors duration-200">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Content Area - Removed padding and max-width for full immersive feel */}
        <main className="flex-1 overflow-y-auto relative p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};