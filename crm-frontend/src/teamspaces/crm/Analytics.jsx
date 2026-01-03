import React, { useState, useEffect } from 'react';
import { BarChart, AreaChart, PieChart, HorizontalBarChart, GaugeChart } from '../../ui-runtime/charts/Charts';
import { getAnalyticsData } from '../../core/selectors/analyticsSelectors';
import { appStore } from '../../core/state/store';
import { Calendar, Filter, ArrowUpRight, ArrowDownRight, MoreHorizontal, Download, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

const KPICard = ({ title, value, trend, trendUp, icon: Icon, colorClass }) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-36 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${colorClass} bg-opacity-10`}>
                    <Icon className={`w-5 h-5 ${colorClass.replace('bg-', 'text-')}`} />
                </div>
                <span className="text-sm font-semibold text-gray-500">{title}</span>
            </div>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {trend}
            </div>
        </div>
        <div>
            <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{value}</h3>
            <p className="text-xs mt-2 text-gray-400 font-medium">vs last month</p>
        </div>
    </div>
);

const ChartCard = ({ title, subtitle, children, action }) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col h-[420px] hover:shadow-lg transition-shadow duration-300">
        <div className="mb-6 flex justify-between items-start">
            <div>
                <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
            </div>
            {action && (
                <button className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-50 rounded-full transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            )}
        </div>
        <div className="flex-1 w-full min-h-0">
            {children}
        </div>
    </div>
);

const Analytics = () => {
    // Initialize with data immediately to avoid flickering
    const [data, setData] = useState(getAnalyticsData());

    const refreshData = () => {
        setData(getAnalyticsData());
    };

    useEffect(() => {
        const unsubscribe = appStore.subscribe(refreshData);
        return () => unsubscribe();
    }, []);

    const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

    // Dynamic Greeting
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

    return (
        <div className="space-y-8 pb-12 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-gray-100 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{greeting}, Team!</h1>
                    <p className="text-gray-500 mt-2">Here's what's happening in your CRM today.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
                        <Calendar className="w-4 h-4" />
                        This Month
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5">
                        <Download className="w-4 h-4" />
                        Export Report
                    </button>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Total Revenue"
                    value={formatCurrency(data.kpis?.totalRevenue || 0)}
                    trend="+12.5%"
                    trendUp={true}
                    icon={DollarSign}
                    colorClass="bg-indigo-500 text-indigo-600"
                />

                {/* Gauge Chart Widget for Target */}
                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-36 relative overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start z-10">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                                <TrendingUp className="w-5 h-5" />
                            </div>
                            <span className="text-sm font-semibold text-gray-500">Revenue Goal</span>
                        </div>
                    </div>
                    <div className="flex-1 -mb-6 mt-2">
                        {/* Mock Goal: 2,000,000 */}
                        <GaugeChart value={data.kpis?.totalRevenue || 0} max={2000000} color="#10b981" />
                    </div>
                </div>

                <KPICard
                    title="Avg. Deal Size"
                    value={formatCurrency(data.kpis?.avgDealSize || 0)}
                    trend="-2.4%"
                    trendUp={false}
                    icon={Activity}
                    colorClass="bg-violet-500 text-violet-600"
                />
                <KPICard
                    title="Win Rate"
                    value={`${data.kpis?.closedWonCount ? Math.round((data.kpis.closedWonCount / (data.kpis.activeDealsCount + data.kpis.closedWonCount)) * 100) : 0}%`}
                    trend="+5.1%"
                    trendUp={true}
                    icon={Users}
                    colorClass="bg-pink-500 text-pink-600"
                />
            </div>

            {/* Main Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Trend - Spans 2 cols */}
                <div className="lg:col-span-2">
                    <ChartCard title="Revenue Trend" subtitle="Income over time" action>
                        {data.revenueTrendData.length > 0 ? (
                            <AreaChart data={data.revenueTrendData} color="#6366f1" />
                        ) : (
                            <div className="h-full flex items-center justify-center text-gray-400">No Data</div>
                        )}
                    </ChartCard>
                </div>

                {/* Lead Status Distribution */}
                <div className="lg:col-span-1">
                    <ChartCard title="Leads by Status" subtitle="Current breakdown" action>
                        <div className="h-full relative">
                            {data.leadsStatusData.length > 0 ? (
                                <PieChart data={data.leadsStatusData} />
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400">No Data</div>
                            )}
                            {/* Legend Overlay */}
                            <div className="absolute bottom-0 w-full flex justify-center flex-wrap gap-3 text-xs text-gray-500">
                                {data.leadsStatusData.slice(0, 3).map((d, i) => (
                                    <div key={d.name} className="flex items-center gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#10b981', '#f59e0b'][i % 6] }} />
                                        {d.name}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ChartCard>
                </div>

                {/* Pipeline Stages */}
                <div className="lg:col-span-1">
                    <ChartCard title="Deal Pipeline" subtitle="Value by stage" action>
                        {data.pipelineChartData.length > 0 ? (
                            <BarChart data={data.pipelineChartData} color="#f43f5e" />
                        ) : (
                            <div className="h-full flex items-center justify-center text-gray-400">No Data</div>
                        )}
                    </ChartCard>
                </div>

                {/* Leads by Source */}
                <div className="lg:col-span-1">
                    <ChartCard title="Leads by Source" subtitle="Acquisition channels" action>
                        {data.leadsBySourceData && data.leadsBySourceData.length > 0 ? (
                            <HorizontalBarChart data={data.leadsBySourceData} color="#10b981" />
                        ) : (
                            <div className="h-full flex items-center justify-center text-gray-400">No Data</div>
                        )}
                    </ChartCard>
                </div>

                {/* Top Deals List */}
                <div className="lg:col-span-1">
                    <ChartCard title="Top Deals" subtitle="Highest value opportunities" action>
                        <div className="overflow-y-auto h-full pr-2 custom-scrollbar">
                            {data.topDeals && data.topDeals.length > 0 ? (
                                <div className="space-y-3">
                                    {data.topDeals.map((deal, i) => (
                                        <div key={deal.id} className="flex items-center justify-between p-3 bg-white hover:bg-gray-50 rounded-xl border border-gray-100 transition-colors group">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors
                                                    ${i === 0 ? 'bg-yellow-100 text-yellow-700' :
                                                        i === 1 ? 'bg-gray-100 text-gray-700' :
                                                            i === 2 ? 'bg-orange-100 text-orange-700' :
                                                                'bg-indigo-50 text-indigo-600'}`}>
                                                    #{i + 1}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-semibold text-gray-900 truncate max-w-[100px]">{deal.name}</div>
                                                    <div className="text-xs text-gray-400 group-hover:text-gray-500 transition-colors">{deal.stage}</div>
                                                </div>
                                            </div>
                                            <div className="text-sm font-bold text-gray-900">
                                                {formatCurrency(deal.amount)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400">No Data</div>
                            )}
                        </div>
                    </ChartCard>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
