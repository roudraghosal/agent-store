import React, { useState, useEffect } from 'react';
import {
    Users, Eye, Calendar, TrendingUp, Globe, Clock, Mail, UserCheck,
    Download, RefreshCw, BarChart3, Smartphone, Monitor, ExternalLink,
    FileSpreadsheet, Share2, Copy, CheckCircle, ChevronDown, Trash2,
    TestTube, Send, FileJson, LinkIcon, Settings, MoreVertical, LogOut
} from 'lucide-react';
import analytics from '../utils/analytics';
import AgentZLogo from '../components/AgentZLogo';
import AdminStats from '../components/AdminStats';

const AdminDashboard = ({ onLogout }) => {
    const [analyticsData, setAnalyticsData] = useState({
        visitors: { total: 0, today: 0, thisWeek: 0, thisMonth: 0 },
        signups: { total: 0, today: 0, thisWeek: 0, buyers: 0, creators: 0, both: 0 },
        recentSignups: [],
        topPages: [],
        countries: [],
        hourlyTraffic: [],
        dailyVisits: [], // New: daily visit tracking
        recentVisitors: [] // New: recent visitor details
    });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [exportStatus, setExportStatus] = useState(''); // For export feedback
    const [showActionsMenu, setShowActionsMenu] = useState(false); // For dropdown menu

    useEffect(() => {
        const loadAnalytics = () => {
            const data = analytics.getStoredAnalytics();

            // Add daily visits data processing
            const visitors = JSON.parse(localStorage.getItem('visitors') || '[]');
            const signups = JSON.parse(localStorage.getItem('signups') || '[]');

            // Process daily visit data for last 30 days
            const dailyVisits = getDailyVisitsData(visitors);
            const recentVisitors = getRecentVisitors(visitors);

            setAnalyticsData({
                ...data,
                dailyVisits,
                recentVisitors
            });
            setLastUpdated(new Date());
            setLoading(false);
        };

        loadAnalytics();

        // Refresh every 30 seconds
        const interval = setInterval(loadAnalytics, 30000);
        return () => clearInterval(interval);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (showActionsMenu && !event.target.closest('.relative')) {
                setShowActionsMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showActionsMenu]);

    // Helper function to get daily visits for last 30 days
    const getDailyVisitsData = (visitors) => {
        const dailyData = {};
        const last30Days = [];

        // Generate last 30 days
        for (let i = 29; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            last30Days.push(dateString);
            dailyData[dateString] = 0;
        }

        // Count visits per day
        visitors.forEach(visitor => {
            const visitDate = new Date(visitor.timestamp).toISOString().split('T')[0];
            if (dailyData.hasOwnProperty(visitDate)) {
                dailyData[visitDate]++;
            }
        });

        return last30Days.map(date => ({
            date,
            visits: dailyData[date],
            dateLabel: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        }));
    };

    // Helper function to get recent visitors with details
    const getRecentVisitors = (visitors) => {
        return visitors
            .slice(-50) // Get last 50 visitors
            .reverse() // Show most recent first
            .map(visitor => ({
                ...visitor,
                timeAgo: getTimeAgo(visitor.timestamp),
                deviceType: getDeviceType(visitor.userAgent),
                browserName: getBrowserName(visitor.userAgent)
            }));
    };

    const getTimeAgo = (timestamp) => {
        const now = new Date();
        const time = new Date(timestamp);
        const diffInMinutes = Math.floor((now - time) / (1000 * 60));

        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
        return `${Math.floor(diffInMinutes / 1440)}d ago`;
    };

    const getDeviceType = (userAgent) => {
        if (!userAgent) return 'Unknown';
        if (userAgent.includes('Mobile')) return 'Mobile';
        if (userAgent.includes('Tablet')) return 'Tablet';
        return 'Desktop';
    };

    const getBrowserName = (userAgent) => {
        if (!userAgent) return 'Unknown';
        if (userAgent.includes('Chrome')) return 'Chrome';
        if (userAgent.includes('Firefox')) return 'Firefox';
        if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) return 'Safari';
        if (userAgent.includes('Edge')) return 'Edge';
        return 'Other';
    };

    // Export functions for Google Sheets
    const exportToCSV = () => {
        setExportStatus('Preparing export...');

        const signupsData = JSON.parse(localStorage.getItem('signups') || '[]');
        const visitorsData = JSON.parse(localStorage.getItem('visitors') || '[]');

        // Prepare signups CSV
        const signupHeaders = ['Email', 'Name', 'Timestamp', 'Type', 'Source', 'User Agent', 'IP'];
        const signupRows = signupsData.map(signup => [
            signup.email || '',
            signup.name || '',
            new Date(signup.timestamp).toLocaleString(),
            signup.type || 'email',
            signup.source || '',
            signup.userAgent || '',
            signup.ip || ''
        ]);

        const signupCsv = [signupHeaders, ...signupRows].map(row =>
            row.map(field => `"${field}"`).join(',')
        ).join('\n');

        // Prepare visitors CSV
        const visitorHeaders = ['Timestamp', 'Page', 'User Agent', 'IP', 'Referrer', 'Duration'];
        const visitorRows = visitorsData.map(visitor => [
            new Date(visitor.timestamp).toLocaleString(),
            visitor.page || '/',
            visitor.userAgent || '',
            visitor.ip || '',
            visitor.referrer || '',
            visitor.duration || ''
        ]);

        const visitorCsv = [visitorHeaders, ...visitorRows].map(row =>
            row.map(field => `"${field}"`).join(',')
        ).join('\n');

        // Download signups CSV
        downloadCSV(signupCsv, 'waitlist-signups');

        // Download visitors CSV
        setTimeout(() => {
            downloadCSV(visitorCsv, 'website-visitors');
            setExportStatus('Export completed!');
            setTimeout(() => setExportStatus(''), 3000);
        }, 500);
    };

    const downloadCSV = (csvContent, filename) => {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const copyGoogleSheetsFormula = () => {
        const formula = `=IMPORTDATA("YOUR_CSV_URL_HERE")`;
        navigator.clipboard.writeText(formula).then(() => {
            setExportStatus('Formula copied to clipboard!');
            setTimeout(() => setExportStatus(''), 3000);
        });
    };

    // Enhanced button functions
    const refreshData = () => {
        setLoading(true);
        setExportStatus('Refreshing data...');

        // Simulate refresh with loading
        setTimeout(() => {
            const data = analytics.getStoredAnalytics();
            const visitors = JSON.parse(localStorage.getItem('visitors') || '[]');
            const signups = JSON.parse(localStorage.getItem('signups') || '[]');

            const dailyVisits = getDailyVisitsData(visitors);
            const recentVisitors = getRecentVisitors(visitors);

            setAnalyticsData({
                ...data,
                dailyVisits,
                recentVisitors
            });
            setLastUpdated(new Date());
            setLoading(false);
            setExportStatus('Data refreshed!');
            setTimeout(() => setExportStatus(''), 2000);
        }, 1000);
    };

    const clearAllData = () => {
        if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
            localStorage.removeItem('visitors');
            localStorage.removeItem('signups');
            localStorage.removeItem('analytics');

            setAnalyticsData({
                visitors: { total: 0, today: 0, thisWeek: 0, thisMonth: 0 },
                signups: { total: 0, today: 0, thisWeek: 0, buyers: 0, creators: 0, both: 0 },
                recentSignups: [],
                topPages: [],
                countries: [],
                hourlyTraffic: [],
                dailyVisits: [],
                recentVisitors: []
            });

            setExportStatus('All data cleared!');
            setTimeout(() => setExportStatus(''), 3000);
        }
    };

    const generateTestData = () => {
        setExportStatus('Generating test data...');

        // Generate sample visitors
        const testVisitors = [];
        const testSignups = [];

        for (let i = 0; i < 100; i++) {
            const timestamp = new Date();
            timestamp.setDate(timestamp.getDate() - Math.floor(Math.random() * 30));
            timestamp.setHours(Math.floor(Math.random() * 24));
            timestamp.setMinutes(Math.floor(Math.random() * 60));

            testVisitors.push({
                id: Date.now() + i,
                timestamp: timestamp.toISOString(),
                page: Math.random() > 0.7 ? '/about' : '/',
                userAgent: Math.random() > 0.6 ?
                    'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15' :
                    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                ip: `192.168.1.${Math.floor(Math.random() * 254) + 1}`,
                referrer: Math.random() > 0.8 ? 'https://google.com' : '',
                country: ['US', 'UK', 'CA', 'AU', 'DE', 'FR', 'IN', 'JP'][Math.floor(Math.random() * 8)]
            });
        }

        // Generate sample signups
        const emails = ['john@example.com', 'sarah@test.com', 'mike@demo.org', 'lisa@sample.io', 'alex@temp.net'];
        const names = ['John Doe', 'Sarah Smith', 'Mike Johnson', 'Lisa Wilson', 'Alex Brown'];

        for (let i = 0; i < 25; i++) {
            const timestamp = new Date();
            timestamp.setDate(timestamp.getDate() - Math.floor(Math.random() * 15));

            testSignups.push({
                id: Date.now() + i + 1000,
                email: emails[Math.floor(Math.random() * emails.length)].replace('@', `${i}@`),
                name: names[Math.floor(Math.random() * names.length)],
                timestamp: timestamp.toISOString(),
                type: 'email',
                source: 'home_form',
                userType: ['buyer', 'creator', 'both'][Math.floor(Math.random() * 3)],
                userAgent: testVisitors[i]?.userAgent
            });
        }

        // Store test data
        localStorage.setItem('visitors', JSON.stringify(testVisitors));
        localStorage.setItem('signups', JSON.stringify(testSignups));

        // Refresh the data
        setTimeout(() => {
            refreshData();
            setExportStatus('Test data generated successfully!');
        }, 500);
    };

    const exportToJSON = () => {
        setExportStatus('Preparing JSON export...');

        const fullData = {
            visitors: JSON.parse(localStorage.getItem('visitors') || '[]'),
            signups: JSON.parse(localStorage.getItem('signups') || '[]'),
            analytics: analyticsData,
            exportedAt: new Date().toISOString()
        };

        const jsonContent = JSON.stringify(fullData, null, 2);
        const blob = new Blob([jsonContent], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `agentz-store-analytics-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);

        setExportStatus('JSON exported successfully!');
        setTimeout(() => setExportStatus(''), 3000);
    };

    const sendTestEmail = () => {
        setExportStatus('Sending test email...');

        // Simulate email sending (in real app, this would call your email service)
        setTimeout(() => {
            const emailData = {
                to: 'admin@agentzstore.com',
                subject: 'Daily Analytics Report',
                body: `
                    Daily Report for ${new Date().toLocaleDateString()}:
                    
                    Visitors Today: ${analyticsData.visitors.today}
                    Signups Today: ${analyticsData.signups.today}
                    Total Visitors: ${analyticsData.visitors.total}
                    Total Signups: ${analyticsData.signups.total}
                    
                    Generated at: ${new Date().toLocaleString()}
                `
            };

            console.log('Email would be sent:', emailData);
            setExportStatus('Test email sent! (Check console for details)');
            setTimeout(() => setExportStatus(''), 3000);
        }, 1500);
    };

    const copyShareableLink = () => {
        const currentUrl = window.location.origin + '/admin';
        navigator.clipboard.writeText(currentUrl).then(() => {
            setExportStatus('Admin link copied to clipboard!');
            setTimeout(() => setExportStatus(''), 3000);
        });
    };

    const StatCard = ({ icon, title, value, subtitle, trend }) => (
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:bg-gray-700 transition-all">
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center text-gray-400 text-sm font-medium">
                        {icon}
                        <span className="ml-2">{title}</span>
                    </div>
                    <div className="text-2xl font-bold text-white mt-2">{value}</div>
                    {subtitle && (
                        <div className="text-sm text-gray-400 mt-1">{subtitle}</div>
                    )}
                </div>
                {trend && (
                    <div className="text-green-400 text-sm font-medium">
                        ↑ {trend}
                    </div>
                )}
            </div>
        </div>
    );

    const TabButton = ({ id, label, isActive, onClick }) => (
        <button
            onClick={() => onClick(id)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isActive
                ? 'bg-red-600 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
        >
            {label}
        </button>
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Enhanced Header with Logout */}
            <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-2xl p-6 mb-8 mx-4 mt-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center space-x-4">
                        <AgentZLogo size="default" />
                        <div>
                            <h1 className="text-2xl font-bold text-white">AgentZ Store Analytics</h1>
                            <p className="text-gray-400 text-sm">Admin Dashboard - Monitor your startup's growth</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-3">
                        {exportStatus && (
                            <div className="flex items-center space-x-2 bg-green-900 text-green-300 px-3 py-1 rounded-lg text-sm">
                                <CheckCircle className="w-4 h-4" />
                                <span>{exportStatus}</span>
                            </div>
                        )}

                        {/* Logout Button */}
                        {onLogout && (
                            <button
                                onClick={onLogout}
                                className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl text-gray-300 hover:text-white transition-all"
                            >
                                <LogOut className="w-4 h-4" />
                                <span className="text-sm">Logout</span>
                            </button>
                        )}

                        <button
                            onClick={refreshData}
                            disabled={loading}
                            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                            <span>Refresh</span>
                        </button>

                        <button
                            onClick={exportToCSV}
                            className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            <span>CSV Export</span>
                        </button>

                        {/* Actions Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setShowActionsMenu(!showActionsMenu)}
                                className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                            >
                                <Settings className="w-4 h-4" />
                                <span>Actions</span>
                                <ChevronDown className="w-3 h-3" />
                            </button>

                            {showActionsMenu && (
                                <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50">
                                    <div className="py-1">
                                        <button
                                            onClick={() => {
                                                exportToJSON();
                                                setShowActionsMenu(false);
                                            }}
                                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                                        >
                                            <FileJson className="w-4 h-4" />
                                            <span>Export JSON</span>
                                        </button>

                                        <button
                                            onClick={() => {
                                                generateTestData();
                                                setShowActionsMenu(false);
                                            }}
                                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                                        >
                                            <TestTube className="w-4 h-4" />
                                            <span>Generate Test Data</span>
                                        </button>

                                        <button
                                            onClick={() => {
                                                sendTestEmail();
                                                setShowActionsMenu(false);
                                            }}
                                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                                        >
                                            <Send className="w-4 h-4" />
                                            <span>Send Report Email</span>
                                        </button>

                                        <button
                                            onClick={() => {
                                                copyShareableLink();
                                                setShowActionsMenu(false);
                                            }}
                                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                                        >
                                            <LinkIcon className="w-4 h-4" />
                                            <span>Copy Admin Link</span>
                                        </button>

                                        <div className="border-t border-gray-700 my-1"></div>

                                        <button
                                            onClick={() => {
                                                clearAllData();
                                                setShowActionsMenu(false);
                                            }}
                                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-400 hover:bg-gray-700"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                            <span>Clear All Data</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col items-end">
                            <div className="text-sm text-gray-400">
                                Last updated: {lastUpdated.toLocaleTimeString()}
                            </div>
                            <div className="flex items-center space-x-1 mt-1">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                <span className="text-xs text-green-400">Live</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Tabs */}
                <div className="mb-8">
                    <div className="flex space-x-2">
                        <TabButton
                            id="overview"
                            label="Overview"
                            isActive={activeTab === 'overview'}
                            onClick={setActiveTab}
                        />
                        <TabButton
                            id="daily-visits"
                            label="Daily Visits"
                            isActive={activeTab === 'daily-visits'}
                            onClick={setActiveTab}
                        />
                        <TabButton
                            id="signups"
                            label="Waitlist"
                            isActive={activeTab === 'signups'}
                            onClick={setActiveTab}
                        />
                        <TabButton
                            id="traffic"
                            label="Traffic Details"
                            isActive={activeTab === 'traffic'}
                            onClick={setActiveTab}
                        />
                        <TabButton
                            id="google-sheets"
                            label="Google Sheets"
                            isActive={activeTab === 'google-sheets'}
                            onClick={setActiveTab}
                        />
                    </div>
                </div>

                {/* Overview Tab */}
                {activeTab === 'overview' && (
                    <div className="space-y-8">
                        {/* Key Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <StatCard
                                icon={<Eye className="w-5 h-5" />}
                                title="Total Visitors"
                                value={analyticsData.visitors.total.toLocaleString()}
                                subtitle={`${analyticsData.visitors.today} today`}
                            />
                            <StatCard
                                icon={<UserCheck className="w-5 h-5" />}
                                title="Total Signups"
                                value={analyticsData.signups.total.toLocaleString()}
                                subtitle={`${analyticsData.signups.today} today`}
                            />
                            <StatCard
                                icon={<Calendar className="w-5 h-5" />}
                                title="This Week"
                                value={analyticsData.visitors.thisWeek.toLocaleString()}
                                subtitle="visitors"
                            />
                            <StatCard
                                icon={<TrendingUp className="w-5 h-5" />}
                                title="This Month"
                                value={analyticsData.visitors.thisMonth.toLocaleString()}
                                subtitle="visitors"
                            />
                        </div>

                        {/* Charts Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* User Types Distribution */}
                            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">User Interest</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Want to Buy</span>
                                        <div className="flex items-center space-x-2">
                                            <div className="w-24 h-2 bg-gray-200 rounded-full">
                                                <div
                                                    className="h-2 bg-blue-600 rounded-full"
                                                    style={{ width: `${analyticsData.signups.total > 0 ? (analyticsData.signups.buyers / analyticsData.signups.total * 100) : 0}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-sm font-medium">{analyticsData.signups.buyers}</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Want to Sell</span>
                                        <div className="flex items-center space-x-2">
                                            <div className="w-24 h-2 bg-gray-200 rounded-full">
                                                <div
                                                    className="h-2 bg-green-600 rounded-full"
                                                    style={{ width: `${analyticsData.signups.total > 0 ? (analyticsData.signups.creators / analyticsData.signups.total * 100) : 0}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-sm font-medium">{analyticsData.signups.creators}</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Both</span>
                                        <div className="flex items-center space-x-2">
                                            <div className="w-24 h-2 bg-gray-200 rounded-full">
                                                <div
                                                    className="h-2 bg-purple-600 rounded-full"
                                                    style={{ width: `${analyticsData.signups.total > 0 ? (analyticsData.signups.both / analyticsData.signups.total * 100) : 0}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-sm font-medium">{analyticsData.signups.both}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Top Countries */}
                            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Countries</h3>
                                <div className="space-y-3">
                                    {analyticsData.countries.slice(0, 5).map((country, index) => (
                                        <div key={index} className="flex justify-between items-center">
                                            <div className="flex items-center">
                                                <Globe className="w-4 h-4 text-gray-400 mr-2" />
                                                <span className="text-gray-600">{country.country}</span>
                                            </div>
                                            <span className="text-sm font-medium">{country.count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Daily Visits Tab */}
                {activeTab === 'daily-visits' && (
                    <div className="space-y-6">
                        {/* Daily Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <StatCard
                                icon={<Eye className="w-5 h-5" />}
                                title="Today's Visits"
                                value={analyticsData.visitors.today}
                                subtitle="Current day"
                                trend=""
                            />
                            <StatCard
                                icon={<Calendar className="w-5 h-5" />}
                                title="Yesterday"
                                value={analyticsData.dailyVisits.length > 1 ? analyticsData.dailyVisits[analyticsData.dailyVisits.length - 2]?.visits || 0 : 0}
                                subtitle="Previous day"
                                trend=""
                            />
                            <StatCard
                                icon={<TrendingUp className="w-5 h-5" />}
                                title="This Week"
                                value={analyticsData.visitors.thisWeek}
                                subtitle="7 days"
                                trend=""
                            />
                            <StatCard
                                icon={<BarChart3 className="w-5 h-5" />}
                                title="This Month"
                                value={analyticsData.visitors.thisMonth}
                                subtitle="30 days"
                                trend=""
                            />
                        </div>

                        {/* 30-Day Visit Chart */}
                        <div className="bg-gray-800 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-6 text-white">Daily Visits (Last 30 Days)</h3>
                            <div className="space-y-3">
                                {analyticsData.dailyVisits.map((day, index) => {
                                    const maxVisits = Math.max(...analyticsData.dailyVisits.map(d => d.visits));
                                    const percentage = maxVisits > 0 ? (day.visits / maxVisits) * 100 : 0;

                                    return (
                                        <div key={index} className="flex items-center space-x-4">
                                            <span className="text-sm text-gray-400 w-16">{day.dateLabel}</span>
                                            <div className="flex-1 bg-gray-700 rounded-full h-6 relative">
                                                <div
                                                    className="bg-gradient-to-r from-blue-600 to-blue-400 h-6 rounded-full transition-all duration-300"
                                                    style={{ width: `${Math.max(percentage, 2)}%` }}
                                                ></div>
                                                <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                                                    {day.visits}
                                                </span>
                                            </div>
                                            <span className="text-sm text-gray-300 w-12 text-right">{day.visits}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Recent Visitors */}
                        <div className="bg-gray-800 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4 text-white">Recent Visitors</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-gray-700 text-gray-400">
                                            <th className="text-left py-2">Time</th>
                                            <th className="text-left py-2">Page</th>
                                            <th className="text-left py-2">Device</th>
                                            <th className="text-left py-2">Browser</th>
                                            <th className="text-left py-2">Location</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {analyticsData.recentVisitors.slice(0, 20).map((visitor, index) => (
                                            <tr key={index} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                                                <td className="py-3 text-gray-300">{visitor.timeAgo}</td>
                                                <td className="py-3">
                                                    <span className="bg-gray-700 px-2 py-1 rounded text-xs text-gray-300">
                                                        {visitor.page || '/'}
                                                    </span>
                                                </td>
                                                <td className="py-3">
                                                    <div className="flex items-center space-x-1 text-gray-300">
                                                        {visitor.deviceType === 'Mobile' ? <Smartphone className="w-3 h-3" /> : <Monitor className="w-3 h-3" />}
                                                        <span className="text-xs">{visitor.deviceType}</span>
                                                    </div>
                                                </td>
                                                <td className="py-3 text-gray-300">{visitor.browserName}</td>
                                                <td className="py-3 text-gray-400">{visitor.country || 'Unknown'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* Google Sheets Integration Tab */}
                {activeTab === 'google-sheets' && (
                    <div className="space-y-6">
                        <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-500/30 rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2 text-white">
                                <FileSpreadsheet className="w-6 h-6" />
                                <span>Google Sheets Integration</span>
                            </h3>

                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Method 1: CSV Export */}
                                <div className="bg-gray-800 p-6 rounded-lg">
                                    <h4 className="font-semibold mb-3 text-green-400">Method 1: CSV Export (Recommended)</h4>
                                    <ol className="space-y-3 text-sm text-gray-300">
                                        <li className="flex items-start space-x-2">
                                            <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mt-0.5">1</span>
                                            <span>Click "Export to CSV" button above to download your data</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mt-0.5">2</span>
                                            <span>Open Google Sheets and create a new spreadsheet</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mt-0.5">3</span>
                                            <span>Go to File → Import → Upload, then select your CSV file</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mt-0.5">4</span>
                                            <span>Choose "Replace current sheet" and click "Import data"</span>
                                        </li>
                                    </ol>

                                    <button
                                        onClick={exportToCSV}
                                        className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                                    >
                                        <Download className="w-4 h-4" />
                                        <span>Export to CSV Files</span>
                                    </button>
                                </div>

                                {/* Method 2: API Integration */}
                                <div className="bg-gray-800 p-6 rounded-lg">
                                    <h4 className="font-semibold mb-3 text-blue-400">Method 2: API Integration (Advanced)</h4>
                                    <div className="space-y-3 text-sm text-gray-300">
                                        <p>For real-time sync, you'll need:</p>
                                        <ul className="list-disc list-inside space-y-1 text-xs pl-2">
                                            <li>Google Cloud Console project</li>
                                            <li>Google Sheets API enabled</li>
                                            <li>Service account credentials</li>
                                            <li>Shared Google Sheet</li>
                                        </ul>

                                        <div className="bg-gray-900 p-3 rounded mt-4">
                                            <p className="text-xs text-yellow-400 mb-2">Sample Google Apps Script (for auto-import):</p>
                                            <code className="text-xs text-gray-300 block">
                                                function importCSV() {`{`}<br />
                                                &nbsp;&nbsp;// Your CSV import logic here<br />
                                                {`}`}
                                            </code>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => {
                                            const apiInfo = `
Google Sheets API Integration Setup:

1. Go to Google Cloud Console (console.cloud.google.com)
2. Create a new project or select existing one
3. Enable Google Sheets API
4. Create Service Account credentials
5. Download JSON credentials file
6. Share your Google Sheet with service account email
7. Update your backend with credentials

Sample Node.js code:
const { google } = require('googleapis');
const sheets = google.sheets('v4');

Need help? Contact: support@agentzstore.com
                                            `;
                                            alert(apiInfo);
                                            setExportStatus('API setup info displayed!');
                                            setTimeout(() => setExportStatus(''), 3000);
                                        }}
                                        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                                    >
                                        <Share2 className="w-4 h-4" />
                                        <span>Setup API Integration</span>
                                    </button>
                                </div>
                            </div>

                            {/* Sample Sheet Template */}
                            <div className="mt-6 bg-gray-800 p-4 rounded-lg">
                                <h4 className="font-semibold mb-2 text-white">Sample Google Sheets Template</h4>
                                <p className="text-sm text-gray-400 mb-3">You can copy this template to get started:</p>
                                <div className="bg-gray-900 p-3 rounded text-xs overflow-x-auto">
                                    <div className="grid grid-cols-7 gap-2 text-gray-300 font-mono min-w-max">
                                        <div className="font-bold text-yellow-400">Email</div>
                                        <div className="font-bold text-yellow-400">Name</div>
                                        <div className="font-bold text-yellow-400">Date</div>
                                        <div className="font-bold text-yellow-400">Type</div>
                                        <div className="font-bold text-yellow-400">Source</div>
                                        <div className="font-bold text-yellow-400">Device</div>
                                        <div className="font-bold text-yellow-400">Location</div>

                                        <div>user@example.com</div>
                                        <div>John Doe</div>
                                        <div>2024-01-15</div>
                                        <div>waitlist</div>
                                        <div>home_form</div>
                                        <div>Desktop</div>
                                        <div>US</div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        // Create a proper Google Sheets template URL
                                        const templateUrl = 'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit#gid=0';
                                        const csvHeaders = 'Email,Name,Timestamp,Type,Source,Device,Location\n';
                                        const sampleRow = 'user@example.com,John Doe,2024-01-15 10:30:00,waitlist,home_form,Desktop,US\n';
                                        const templateData = csvHeaders + sampleRow;

                                        // Copy template data to clipboard
                                        navigator.clipboard.writeText(templateData).then(() => {
                                            setExportStatus('Template data copied! Paste into Google Sheets.');

                                            // Also provide instructions
                                            setTimeout(() => {
                                                const instructions = `
Template Data Copied!

Instructions:
1. Go to Google Sheets (sheets.google.com)
2. Create a new spreadsheet
3. Paste the copied data (Ctrl+V)
4. Your template is ready!

The data includes sample headers and one example row.
Use this format for importing your CSV exports.
                                                `;
                                                alert(instructions);
                                            }, 1000);

                                            setTimeout(() => setExportStatus(''), 5000);
                                        });
                                    }}
                                    className="mt-3 bg-gray-700 hover:bg-gray-600 text-white py-1 px-3 rounded text-xs flex items-center space-x-1 transition-colors"
                                >
                                    <Copy className="w-3 h-3" />
                                    <span>Copy Template Data</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Signups Tab */}
                {activeTab === 'signups' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard
                                icon={<Users className="w-5 h-5" />}
                                title="Total Signups"
                                value={analyticsData.signups.total}
                                subtitle="All time"
                            />
                            <StatCard
                                icon={<Calendar className="w-5 h-5" />}
                                title="This Week"
                                value={analyticsData.signups.thisWeek}
                                subtitle="New signups"
                            />
                            <StatCard
                                icon={<Clock className="w-5 h-5" />}
                                title="Today"
                                value={analyticsData.signups.today}
                                subtitle="New signups"
                            />
                        </div>

                        {/* Recent Signups */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                            <div className="p-6 border-b border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900">Recent Signups</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {analyticsData.recentSignups.map((signup, index) => (
                                            <tr key={index} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center">
                                                        {signup.picture ? (
                                                            <img src={signup.picture} alt={signup.name} className="w-8 h-8 rounded-full mr-3" />
                                                        ) : (
                                                            <div className="w-8 h-8 bg-gray-300 rounded-full mr-3 flex items-center justify-center">
                                                                <span className="text-xs font-medium text-gray-600">
                                                                    {signup.name ? signup.name.charAt(0).toUpperCase() : '?'}
                                                                </span>
                                                            </div>
                                                        )}
                                                        <span className="text-sm font-medium text-gray-900">{signup.name || 'Anonymous'}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{signup.email}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${signup.userType === 'buyer' ? 'bg-blue-100 text-blue-800' :
                                                        signup.userType === 'creator' ? 'bg-green-100 text-green-800' :
                                                            'bg-purple-100 text-purple-800'
                                                        }`}>
                                                        {signup.userType || 'buyer'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{signup.source}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {new Date(signup.timestamp).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* Traffic Tab */}
                {activeTab === 'traffic' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Top Pages */}
                            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Pages</h3>
                                <div className="space-y-3">
                                    {analyticsData.topPages.map((page, index) => (
                                        <div key={index} className="flex justify-between items-center">
                                            <span className="text-gray-600 truncate">{page.page === '/' ? 'Home' : page.page}</span>
                                            <span className="text-sm font-medium">{page.count} views</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Hourly Traffic */}
                            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Traffic by Hour</h3>
                                <div className="space-y-2">
                                    {analyticsData.hourlyTraffic.map((hour, index) => (
                                        <div key={index} className="flex items-center space-x-3">
                                            <span className="text-xs text-gray-500 w-8">{hour.hour}:00</span>
                                            <div className="flex-1 h-4 bg-gray-200 rounded">
                                                <div
                                                    className="h-4 bg-blue-600 rounded"
                                                    style={{ width: `${Math.max((hour.count / Math.max(...analyticsData.hourlyTraffic.map(h => h.count))) * 100, 2)}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-xs text-gray-600 w-8">{hour.count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;