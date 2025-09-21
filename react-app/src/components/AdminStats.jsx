import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const AdminStats = ({ analyticsData }) => {
    const getTrendIcon = (current, previous) => {
        if (current > previous) return <TrendingUp className="w-4 h-4 text-green-400" />;
        if (current < previous) return <TrendingDown className="w-4 h-4 text-red-400" />;
        return <Minus className="w-4 h-4 text-gray-400" />;
    };

    const getTrendColor = (current, previous) => {
        if (current > previous) return 'text-green-400';
        if (current < previous) return 'text-red-400';
        return 'text-gray-400';
    };

    const calculateGrowth = (current, previous) => {
        if (previous === 0) return current > 0 ? '+100%' : '0%';
        const growth = ((current - previous) / previous) * 100;
        return `${growth > 0 ? '+' : ''}${growth.toFixed(1)}%`;
    };

    // Calculate yesterday's data for comparison
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayVisitors = analyticsData.dailyVisits.find(day =>
        new Date(day.date).toDateString() === yesterday.toDateString()
    )?.visitors || 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Today's Visitors */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-400">Today's Visitors</h3>
                    {getTrendIcon(analyticsData.visitors.today, yesterdayVisitors)}
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                    {analyticsData.visitors.today.toLocaleString()}
                </div>
                <div className={`text-sm ${getTrendColor(analyticsData.visitors.today, yesterdayVisitors)}`}>
                    {calculateGrowth(analyticsData.visitors.today, yesterdayVisitors)} from yesterday
                </div>
            </div>

            {/* Total Signups */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-400">Total Signups</h3>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                    {analyticsData.signups.total.toLocaleString()}
                </div>
                <div className="text-sm text-green-400">
                    {analyticsData.signups.today} today
                </div>
            </div>

            {/* Conversion Rate */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-400">Conversion Rate</h3>
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                    {analyticsData.visitors.total > 0
                        ? ((analyticsData.signups.total / analyticsData.visitors.total) * 100).toFixed(1)
                        : '0.0'
                    }%
                </div>
                <div className="text-sm text-gray-400">
                    {analyticsData.signups.total} of {analyticsData.visitors.total} visitors
                </div>
            </div>

            {/* This Week */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-400">This Week</h3>
                    <TrendingUp className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                    {analyticsData.visitors.thisWeek.toLocaleString()}
                </div>
                <div className="text-sm text-blue-400">
                    {analyticsData.signups.thisWeek} signups
                </div>
            </div>
        </div>
    );
};

export default AdminStats;