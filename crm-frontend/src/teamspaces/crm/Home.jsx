import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, Calendar, Activity } from 'lucide-react';
import { appStore } from '../../core/state/store';
import { activityStore } from '../../core/activity/activityStore';
import { getDashboardStats, getRecentActivityFeed } from '../../core/selectors/dashboardSelectors';

const KPICard = ({ title, value, change, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-lg ${color}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
            {change !== undefined && (
                <span className={`text-sm font-medium ${change >= 0 ? 'text-green-600' : 'text-red-600'} flex items-center`}>
                    {change >= 0 ? '+' : ''}{change}%
                    <TrendingUp className="w-4 h-4 ml-1" />
                </span>
            )}
        </div>
        <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
);

const Home = () => {
    const [stats, setStats] = useState({ activeLeads: 0, pipelineValue: 0, wonDealsCount: 0, openDealsCount: 0 });
    const [activities, setActivities] = useState([]);

    // Data Fetching
    const refreshData = () => {
        setStats(getDashboardStats());
        setActivities(getRecentActivityFeed(5));
    };

    useEffect(() => {
        refreshData();

        // Subscribe to stores to update dashboard in real-time
        const unsubscribeApp = appStore.subscribe(refreshData);
        const unsubscribeActivity = activityStore.subscribe(refreshData);

        return () => {
            unsubscribeApp();
            unsubscribeActivity();
        };
    }, []);

    // Format currency
    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
                <div className="text-sm text-gray-500">Real-time Overview</div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Active Leads"
                    value={stats.activeLeads}
                    icon={Users}
                    color="bg-blue-500"
                />
                <KPICard
                    title="Open Pipeline Value"
                    value={formatCurrency(stats.pipelineValue)}
                    icon={BarChart3}
                    color="bg-indigo-500"
                />
                <KPICard
                    title="Open Deals"
                    value={stats.openDealsCount}
                    icon={Calendar}
                    color="bg-purple-500"
                />
                <KPICard
                    title="Deals Won"
                    value={stats.wonDealsCount}
                    icon={TrendingUp}
                    color="bg-emerald-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pipeline Placeholder */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm min-h-[400px]">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Pipeline Overview</h2>
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                        <BarChart3 className="w-16 h-16 mb-4 opacity-20" />
                        <p>Chart visualization coming in future updates</p>
                    </div>
                </div>

                {/* Recent Activity Feed */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm min-h-[400px]">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activities</h2>
                    <div className="space-y-4">
                        {activities.length > 0 ? (
                            activities.map((activity) => (
                                <div key={activity.id} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 mt-1">
                                        <Activity className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-900">
                                            <span className="font-semibold">{activity.actor}</span> {activity.message}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {new Date(activity.timestamp).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-gray-400 py-12">
                                No recent activity
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
