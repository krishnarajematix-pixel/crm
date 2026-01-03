import React from 'react';
import {
    BarChart as RechartsBar,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart as RechartsLine,
    Line,
    PieChart as RechartsPie,
    Pie,
    Cell,
    RadialBarChart,
    RadialBar,
    PolarAngleAxis
} from 'recharts';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#10b981', '#f59e0b'];

export const BarChart = ({ data, dataKey = "value", nameKey = "name", color = "#6366f1" }) => (
    <ResponsiveContainer width="100%" height="100%">
        <RechartsBar data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis dataKey={nameKey} axisLine={false} tickLine={false} fontSize={12} stroke="#6b7280" />
            <YAxis axisLine={false} tickLine={false} fontSize={12} stroke="#6b7280" tickFormatter={(val) => `₹${val / 1000}k`} />
            <Tooltip
                cursor={{ fill: '#f9fafb' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                itemStyle={{ color: '#111827', fontWeight: 600 }}
                labelStyle={{ color: '#6b7280', marginBottom: '4px' }}
            />
            <Bar dataKey={dataKey} fill={color} radius={[6, 6, 0, 0]} animationDuration={1500} />
        </RechartsBar>
    </ResponsiveContainer>
);

export const LineChart = ({ data, dataKey = "value", nameKey = "name", color = "#10b981" }) => (
    <ResponsiveContainer width="100%" height="100%">
        <RechartsLine data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis dataKey={nameKey} axisLine={false} tickLine={false} fontSize={12} stroke="#6b7280" />
            <YAxis axisLine={false} tickLine={false} fontSize={12} stroke="#6b7280" tickFormatter={(val) => `₹${val / 1000}k`} />
            <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                itemStyle={{ color: '#111827', fontWeight: 600 }}
                labelStyle={{ color: '#6b7280', marginBottom: '4px' }}
            />
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={3} dot={{ r: 4, fill: color, strokeWidth: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} animationDuration={1500} />
        </RechartsLine>
    </ResponsiveContainer>
);

export const PieChart = ({ data, dataKey = "value", nameKey = "name" }) => (
    <ResponsiveContainer width="100%" height="100%">
        <RechartsPie>
            <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey={dataKey}
                animationDuration={1500}
                animationBegin={200}
            >
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                ))}
            </Pie>
            <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                itemStyle={{ color: '#111827', fontWeight: 600 }}
            />
        </RechartsPie>
    </ResponsiveContainer>
);

export const AreaChart = ({ data, dataKey = "value", nameKey = "name", color = "#6366f1" }) => (
    <ResponsiveContainer width="100%" height="100%">
        <RechartsLine data={data}>
            <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.1} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis dataKey={nameKey} axisLine={false} tickLine={false} fontSize={12} stroke="#6b7280" />
            <YAxis axisLine={false} tickLine={false} fontSize={12} stroke="#6b7280" tickFormatter={(val) => `₹${val / 1000}k`} />
            <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                itemStyle={{ color: '#111827', fontWeight: 600 }}
                labelStyle={{ color: '#6b7280', marginBottom: '4px' }}
            />
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={3} dot={{ r: 4, fill: color, strokeWidth: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} animationDuration={1500} />
        </RechartsLine>
    </ResponsiveContainer>
);

export const HorizontalBarChart = ({ data, dataKey = "value", nameKey = "name", color = "#8b5cf6" }) => (
    <ResponsiveContainer width="100%" height="100%">
        <RechartsBar data={data} layout="vertical" margin={{ left: 40 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
            <XAxis type="number" hide />
            <YAxis dataKey={nameKey} type="category" axisLine={false} tickLine={false} fontSize={12} stroke="#6b7280" width={80} />
            <Tooltip
                cursor={{ fill: '#f9fafb' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                itemStyle={{ color: '#111827', fontWeight: 600 }}
            />
            <Bar dataKey={dataKey} fill={color} radius={[0, 4, 4, 0]} barSize={20} animationDuration={1500} />
        </RechartsBar>
    </ResponsiveContainer>
);

export const GaugeChart = ({ value, max = 100, color = "#6366f1" }) => {
    // Create data for the radial bar
    const data = [{ name: 'val', value: value, fill: color }];

    // Normalize percentage for calculation
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
                cx="50%"
                cy="70%"
                innerRadius="80%"
                outerRadius="110%"
                barSize={20}
                data={data}
                startAngle={180}
                endAngle={0}
            >
                <RadialBar
                    minAngle={15}
                    background
                    clockWise
                    dataKey="value"
                    cornerRadius={10}
                    animationDuration={2000}
                />
                <text x="50%" y="65%" textAnchor="middle" dominantBaseline="middle" className="text-3xl font-bold fill-gray-900">
                    {Math.round(percentage)}%
                </text>
                <text x="50%" y="80%" textAnchor="middle" dominantBaseline="middle" className="text-xs fill-gray-500 font-medium">
                    Goal Achievement
                </text>
            </RadialBarChart>
        </ResponsiveContainer>
    );
};
