import React, { useState } from 'react'
import {
    BarChart3,
    Download,
    Star,
    DollarSign,
    Users,
    TrendingUp,
    Plus,
    Eye,
    Settings,
    Bell,
    Search,
    Filter
} from 'lucide-react'

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('overview')
    const [userType] = useState('buyer') // or 'creator'

    const stats = [
        {
            title: "Total Automations",
            value: userType === 'buyer' ? "23" : "12",
            change: "+3 this month",
            icon: Download,
            color: "text-blue-400"
        },
        {
            title: userType === 'buyer' ? "Money Saved" : "Total Earnings",
            value: userType === 'buyer' ? "$45,230" : "$12,450",
            change: userType === 'buyer' ? "+$8,920 this month" : "+$2,340 this month",
            icon: DollarSign,
            color: "text-green-400"
        },
        {
            title: userType === 'buyer' ? "Hours Saved" : "Total Sales",
            value: userType === 'buyer' ? "1,240" : "156",
            change: userType === 'buyer' ? "+180 this month" : "+34 this month",
            icon: TrendingUp,
            color: "text-brand-red"
        },
        {
            title: "Success Rate",
            value: "98.5%",
            change: "+0.5% this month",
            icon: Star,
            color: "text-yellow-400"
        }
    ]

    const recentActivity = [
        {
            type: "download",
            title: "Downloaded: Customer Support Chatbot",
            time: "2 hours ago",
            amount: "$299"
        },
        {
            type: "success",
            title: "Automation deployed successfully",
            time: "4 hours ago",
            amount: null
        },
        {
            type: "download",
            title: "Downloaded: Lead Generation System",
            time: "1 day ago",
            amount: "$199"
        },
        {
            type: "update",
            title: "Automation updated: E-commerce Order Flow",
            time: "2 days ago",
            amount: null
        }
    ]

    const automations = [
        {
            id: 1,
            title: "AI Customer Support Chatbot",
            category: "Customer Support",
            price: 299,
            rating: 4.8,
            downloads: 1245,
            status: "Active",
            dateAdded: "2024-03-15"
        },
        {
            id: 2,
            title: "Lead Generation System",
            category: "Sales & Marketing",
            price: 199,
            rating: 4.9,
            downloads: 856,
            status: "Active",
            dateAdded: "2024-03-10"
        },
        {
            id: 3,
            title: "Social Media Scheduler",
            category: "Marketing",
            price: 149,
            rating: 4.7,
            downloads: 2103,
            status: "Active",
            dateAdded: "2024-03-05"
        }
    ]

    return (
        <div className="min-h-screen bg-dark-bg">
            {/* Header */}
            <div className="bg-dark-card/50 border-b border-dark-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold gradient-text">Dashboard</h1>
                            <p className="text-text-muted">Welcome back! Here's your automation overview.</p>
                        </div>

                        <div className="flex items-center space-x-4">
                            <button className="relative p-2 text-text-muted hover:text-text-primary transition-colors duration-300">
                                <Bell className="w-6 h-6" />
                                <span className="absolute top-0 right-0 w-2 h-2 bg-brand-red rounded-full"></span>
                            </button>
                            <button className="p-2 text-text-muted hover:text-text-primary transition-colors duration-300">
                                <Settings className="w-6 h-6" />
                            </button>
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-brand-red rounded-full flex items-center justify-center text-white font-bold text-sm">
                                    JD
                                </div>
                                <span className="text-text-primary font-medium">John Doe</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => {
                        const IconComponent = stat.icon
                        return (
                            <div key={index} className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <IconComponent className={`w-8 h-8 ${stat.color}`} />
                                    <span className="text-text-muted text-sm">{stat.change}</span>
                                </div>
                                <h3 className="text-2xl font-bold gradient-text">{stat.value}</h3>
                                <p className="text-text-muted text-sm">{stat.title}</p>
                            </div>
                        )
                    })}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Navigation Tabs */}
                        <div className="glass rounded-2xl p-6">
                            <div className="flex space-x-1 mb-6">
                                {[
                                    { id: 'overview', label: 'Overview' },
                                    { id: 'automations', label: userType === 'buyer' ? 'My Automations' : 'My Templates' },
                                    { id: 'analytics', label: 'Analytics' }
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${activeTab === tab.id
                                                ? 'bg-brand-red text-white'
                                                : 'text-text-muted hover:text-text-primary hover:bg-dark-card/50'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* Tab Content */}
                            {activeTab === 'overview' && (
                                <div>
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-xl font-bold text-text-primary">Quick Actions</h3>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                                        <button className="p-4 border border-dark-border hover:border-brand-red rounded-xl text-left transition-all duration-300 transform hover:scale-105">
                                            <Plus className="w-6 h-6 text-brand-red mb-2" />
                                            <h4 className="font-bold text-text-primary mb-1">
                                                {userType === 'buyer' ? 'Browse Automations' : 'Create New Template'}
                                            </h4>
                                            <p className="text-text-muted text-sm">
                                                {userType === 'buyer' ? 'Find new automations for your business' : 'Upload a new automation template'}
                                            </p>
                                        </button>

                                        <button className="p-4 border border-dark-border hover:border-brand-red rounded-xl text-left transition-all duration-300 transform hover:scale-105">
                                            <BarChart3 className="w-6 h-6 text-brand-red mb-2" />
                                            <h4 className="font-bold text-text-primary mb-1">View Analytics</h4>
                                            <p className="text-text-muted text-sm">
                                                {userType === 'buyer' ? 'Track your automation performance' : 'Monitor your template sales'}
                                            </p>
                                        </button>
                                    </div>

                                    <div className="bg-gradient-to-r from-brand-red/10 to-brand-red/5 rounded-xl p-6 border border-brand-red/20">
                                        <h4 className="font-bold text-text-primary mb-2">
                                            {userType === 'buyer' ? '💡 Automation Tip' : '🎯 Creator Tip'}
                                        </h4>
                                        <p className="text-text-secondary">
                                            {userType === 'buyer'
                                                ? 'Regular automation maintenance can improve efficiency by up to 30%. Check your automations weekly!'
                                                : 'Templates with detailed documentation and video tutorials sell 3x better. Consider adding these to your submissions.'
                                            }
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'automations' && (
                                <div>
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-xl font-bold text-text-primary">
                                            {userType === 'buyer' ? 'My Automations' : 'My Templates'}
                                        </h3>
                                        <div className="flex items-center space-x-4">
                                            <div className="relative">
                                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted w-4 h-4" />
                                                <input
                                                    type="text"
                                                    placeholder="Search..."
                                                    className="pl-9 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg text-text-primary placeholder-text-muted focus:border-brand-red focus:outline-none"
                                                />
                                            </div>
                                            <button className="p-2 text-text-muted hover:text-text-primary transition-colors duration-300">
                                                <Filter className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        {automations.map((automation) => (
                                            <div key={automation.id} className="border border-dark-border rounded-xl p-4 hover:border-brand-red/30 transition-all duration-300">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1">
                                                        <h4 className="font-bold text-text-primary mb-1">{automation.title}</h4>
                                                        <p className="text-text-muted text-sm mb-2">{automation.category}</p>
                                                        <div className="flex items-center space-x-4 text-sm text-text-muted">
                                                            <span className="flex items-center">
                                                                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                                                                {automation.rating}
                                                            </span>
                                                            <span className="flex items-center">
                                                                <Download className="w-4 h-4 mr-1" />
                                                                {automation.downloads} {userType === 'buyer' ? 'users' : 'sales'}
                                                            </span>
                                                            <span>${automation.price}</span>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center space-x-2">
                                                        <span className={`px-2 py-1 rounded-full text-xs ${automation.status === 'Active'
                                                                ? 'bg-green-500/10 text-green-400'
                                                                : 'bg-red-500/10 text-red-400'
                                                            }`}>
                                                            {automation.status}
                                                        </span>
                                                        <button className="p-2 text-text-muted hover:text-text-primary transition-colors duration-300">
                                                            <Eye className="w-4 h-4" />
                                                        </button>
                                                        <button className="p-2 text-text-muted hover:text-text-primary transition-colors duration-300">
                                                            <Settings className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'analytics' && (
                                <div>
                                    <h3 className="text-xl font-bold text-text-primary mb-6">Analytics Overview</h3>

                                    <div className="bg-dark-card/50 rounded-xl p-8 text-center">
                                        <BarChart3 className="w-16 h-16 text-text-muted mx-auto mb-4" />
                                        <h4 className="text-lg font-bold text-text-primary mb-2">Analytics Dashboard</h4>
                                        <p className="text-text-muted mb-4">
                                            Detailed analytics and insights coming soon. Track your {userType === 'buyer' ? 'automation performance' : 'template sales'} in real-time.
                                        </p>
                                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover text-white font-bold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
                                            Request Early Access
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Recent Activity */}
                        <div className="glass rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-text-primary mb-6">Recent Activity</h3>

                            <div className="space-y-4">
                                {recentActivity.map((activity, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <div className={`w-2 h-2 rounded-full mt-2 ${activity.type === 'download' ? 'bg-blue-400' :
                                                activity.type === 'success' ? 'bg-green-400' :
                                                    activity.type === 'update' ? 'bg-yellow-400' : 'bg-brand-red'
                                            }`}></div>
                                        <div className="flex-1">
                                            <p className="text-text-primary text-sm font-medium">{activity.title}</p>
                                            <div className="flex items-center justify-between mt-1">
                                                <span className="text-text-muted text-xs">{activity.time}</span>
                                                {activity.amount && (
                                                    <span className="text-brand-red text-xs font-bold">{activity.amount}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recommendations */}
                        <div className="glass rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-text-primary mb-6">
                                {userType === 'buyer' ? 'Recommended for You' : 'Performance Tips'}
                            </h3>

                            {userType === 'buyer' ? (
                                <div className="space-y-4">
                                    <div className="border border-dark-border rounded-lg p-4 hover:border-brand-red/30 transition-all duration-300">
                                        <h4 className="font-semibold text-text-primary mb-2">Email Marketing Automation</h4>
                                        <p className="text-text-muted text-sm mb-3">Perfect for your e-commerce business</p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-brand-red font-bold">$179</span>
                                            <button className="text-brand-red hover:text-brand-red-hover text-sm font-medium">
                                                View →
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="bg-brand-red/10 rounded-lg p-4 border border-brand-red/20">
                                        <h4 className="font-semibold text-text-primary mb-2">📈 Optimize Your Listings</h4>
                                        <p className="text-text-secondary text-sm">
                                            Add video tutorials to increase sales by 300%
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard