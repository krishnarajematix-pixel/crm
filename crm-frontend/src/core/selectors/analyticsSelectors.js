import { appStore } from '../state/store';
import { EntityStore } from '../state/entityStore';

export const getAnalyticsData = (timeRange = 'all') => {
    const state = appStore.getState();
    const leads = state.entities.leads ? EntityStore.getAll(state.entities.leads) : [];
    const deals = state.entities.deals ? EntityStore.getAll(state.entities.deals) : [];

    // Check if we have real data
    const hasRealData = leads.length > 0 || deals.length > 0;

    if (!hasRealData) {
        // Return rich static / demo data
        return {
            pipelineChartData: [
                { name: 'Qualification', value: 125000 },
                { name: 'Needs Analysis', value: 85000 },
                { name: 'Proposal/Price Quote', value: 240000 },
                { name: 'Negotiation', value: 180000 },
                { name: 'Closed Won', value: 350000 }
            ],
            leadsStatusData: [
                { name: 'New', value: 45 },
                { name: 'Contacted', value: 32 },
                { name: 'Qualified', value: 18 },
                { name: 'Lost', value: 12 },
                { name: 'Junk', value: 5 }
            ],
            revenueTrendData: [
                { name: '2025-01', value: 120000 },
                { name: '2025-02', value: 190000 },
                { name: '2025-03', value: 150000 },
                { name: '2025-04', value: 280000 },
                { name: '2025-05', value: 210000 },
                { name: '2025-06', value: 310000 }
            ],
            leadsBySourceData: [
                { name: 'Website', value: 85 },
                { name: 'Referral', value: 64 },
                { name: 'Cold Call', value: 32 },
                { name: 'LinkedIn', value: 41 },
                { name: 'Events', value: 20 }
            ],
            topDeals: [
                { id: 'd1', name: 'TechCorp Enterprise License', amount: 150000, stage: 'Negotiation' },
                { id: 'd2', name: 'Global Logistics Implementation', amount: 125000, stage: 'Proposal' },
                { id: 'd3', name: 'StartUp Scaling Package', amount: 85000, stage: 'Qualification' },
                { id: 'd4', name: 'Retail Chain POS Upgrade', amount: 65000, stage: 'Closed Won' },
                { id: 'd5', name: 'Consulting Retainer', amount: 45000, stage: 'Needs Analysis' }
            ],
            kpis: {
                totalRevenue: 1245000,
                activeDealsCount: 42,
                avgDealSize: 29642,
                closedWonCount: 18
            }
        };
    }

    // 1. Pipeline by Stage (Bar Chart)
    const pipelineByStage = deals.reduce((acc, deal) => {
        const stage = deal.stage || 'Unknown';
        if (!acc[stage]) acc[stage] = 0;
        acc[stage] += (Number(deal.amount) || 0);
        return acc;
    }, {});

    const pipelineChartData = Object.keys(pipelineByStage).map(stage => ({
        name: stage,
        value: pipelineByStage[stage]
    }));

    // 2. Leads Source/Status Distribution (Pie/Donut)
    const leadsByStatus = leads.reduce((acc, lead) => {
        const status = lead.status || 'Unknown';
        if (!acc[status]) acc[status] = 0;
        acc[status]++;
        return acc;
    }, {});

    const leadsStatusData = Object.keys(leadsByStatus).map(status => ({
        name: status,
        value: leadsByStatus[status]
    }));

    // 3. Revenue Trend (Line Chart) -> Mocked based on Closing Date
    // We actually have closingDate in deals!
    const revenueByMonth = {};
    deals.forEach(deal => {
        if (deal.closingDate && deal.amount) {
            const date = new Date(deal.closingDate);
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            if (!revenueByMonth[key]) revenueByMonth[key] = 0;
            revenueByMonth[key] += Number(deal.amount);
        }
    });

    const revenueTrendData = Object.keys(revenueByMonth).sort().map(key => ({
        name: key, // "2025-03"
        value: revenueByMonth[key]
    }));

    // 4. KPIs
    const totalRevenue = deals.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
    const activeDealsCount = deals.filter(d => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost').length;
    const closedWonCount = deals.filter(d => d.stage === 'Closed Won').length;
    const avgDealSize = deals.length > 0 ? totalRevenue / deals.length : 0;

    // 5. Leads by Source (Mock Logic as field doesn't exist in seed yet)
    // In real app, simple reduce on 'leadSource' field
    const leadsBySourceData = [
        { name: 'Website', value: Math.floor(leads.length * 0.4) },
        { name: 'Referral', value: Math.floor(leads.length * 0.3) },
        { name: 'Cold Call', value: Math.floor(leads.length * 0.2) },
        { name: 'Social', value: leads.length - Math.floor(leads.length * 0.9) } // Remainder
    ].filter(i => i.value > 0);

    // 6. Top Deals (Table Data)
    const topDeals = [...deals]
        .sort((a, b) => (Number(b.amount) || 0) - (Number(a.amount) || 0))
        .slice(0, 5)
        .map(d => ({
            id: d.id,
            name: d.dealName,
            amount: d.amount,
            stage: d.stage
        }));

    return {
        pipelineChartData,
        leadsStatusData,
        revenueTrendData,
        leadsBySourceData,
        topDeals,
        kpis: {
            totalRevenue,
            activeDealsCount,
            avgDealSize,
            closedWonCount
        }
    };
};
