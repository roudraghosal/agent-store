import React, { useState } from 'react'
import { Search, Filter, Star, DollarSign, Clock, Users, Zap, Download } from 'lucide-react'

const Browse = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [sortBy, setSortBy] = useState('popular')

    const categories = [
        'All Categories',
        'Customer Support',
        'Sales & Marketing',
        'Data Processing',
        'Content Creation',
        'HR & Recruiting',
        'Project Management',
        'E-commerce',
        'Social Media',
        'Finance & Accounting'
    ]

    const automations = [
        {
            id: 1,
            title: "AI Customer Support Chatbot",
            description: "Automated customer service with 24/7 support, ticket routing, and FAQ handling",
            price: 299,
            rating: 4.8,
            sales: 1245,
            category: "Customer Support",
            image: "🤖",
            tags: ["AI", "Chat", "Support"],
            creator: "TechFlow Solutions"
        },
        {
            id: 2,
            title: "Lead Generation & Qualification",
            description: "Automatically capture, score, and qualify leads from multiple sources",
            price: 199,
            rating: 4.9,
            sales: 856,
            category: "Sales & Marketing",
            image: "🎯",
            tags: ["Leads", "CRM", "Sales"],
            creator: "SalesAutomation Pro"
        },
        {
            id: 3,
            title: "Social Media Content Scheduler",
            description: "Auto-generate and schedule content across all social media platforms",
            price: 149,
            rating: 4.7,
            sales: 2103,
            category: "Social Media",
            image: "📱",
            tags: ["Social", "Content", "Scheduling"],
            creator: "ContentMaster AI"
        },
        {
            id: 4,
            title: "Invoice & Payment Automation",
            description: "Automated invoicing, payment tracking, and financial reporting system",
            price: 399,
            rating: 4.6,
            sales: 567,
            category: "Finance & Accounting",
            image: "💰",
            tags: ["Finance", "Invoicing", "Payments"],
            creator: "FinanceFlow"
        },
        {
            id: 5,
            title: "E-commerce Order Processing",
            description: "Complete order fulfillment automation from cart to delivery tracking",
            price: 249,
            rating: 4.8,
            sales: 934,
            category: "E-commerce",
            image: "🛒",
            tags: ["E-commerce", "Orders", "Fulfillment"],
            creator: "ShopifyMaster"
        },
        {
            id: 6,
            title: "HR Recruitment Pipeline",
            description: "Automated candidate screening, interview scheduling, and onboarding",
            price: 349,
            rating: 4.5,
            sales: 423,
            category: "HR & Recruiting",
            image: "👥",
            tags: ["HR", "Recruiting", "Onboarding"],
            creator: "HRAutomation Hub"
        }
    ]

    const filteredAutomations = automations.filter(automation => {
        const matchesSearch = automation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            automation.description.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === 'all' || automation.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    return (
        <div className="min-h-screen bg-dark-bg py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
                        Browse Automations
                    </h1>
                    <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                        Discover thousands of ready-made automations to transform your business processes
                    </p>
                </div>

                {/* Search & Filters */}
                <div className="glass rounded-2xl p-6 mb-8">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Search */}
                        <div className="flex-1">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search automations..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-dark-card border border-dark-border rounded-xl text-text-primary placeholder-text-muted focus:border-brand-red focus:outline-none transition-all duration-300"
                                />
                            </div>
                        </div>

                        {/* Category Filter */}
                        <div className="lg:w-64">
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-text-primary focus:border-brand-red focus:outline-none transition-all duration-300"
                            >
                                <option value="all">All Categories</option>
                                {categories.slice(1).map((category) => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>
                        </div>

                        {/* Sort */}
                        <div className="lg:w-48">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-text-primary focus:border-brand-red focus:outline-none transition-all duration-300"
                            >
                                <option value="popular">Most Popular</option>
                                <option value="rating">Highest Rated</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="newest">Newest First</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <div className="flex justify-between items-center mb-6">
                    <p className="text-text-secondary">
                        Showing {filteredAutomations.length} automations
                    </p>
                    <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-text-muted" />
                        <span className="text-text-muted text-sm">Filter & Sort</span>
                    </div>
                </div>

                {/* Automations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredAutomations.map((automation) => (
                        <div key={automation.id} className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105 cursor-pointer">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="text-4xl">{automation.image}</div>
                                <div className="flex items-center gap-1">
                                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                    <span className="text-text-primary font-semibold">{automation.rating}</span>
                                </div>
                            </div>

                            {/* Title & Description */}
                            <h3 className="text-xl font-bold text-text-primary mb-2">{automation.title}</h3>
                            <p className="text-text-secondary text-sm mb-4 line-clamp-2">{automation.description}</p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {automation.tags.map((tag, index) => (
                                    <span key={index} className="px-2 py-1 bg-brand-red/10 text-brand-red text-xs rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Stats */}
                            <div className="flex items-center justify-between mb-4 text-sm text-text-muted">
                                <div className="flex items-center gap-1">
                                    <Users className="w-4 h-4" />
                                    <span>{automation.sales} sales</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    <span>5-15 min setup</span>
                                </div>
                            </div>

                            {/* Creator */}
                            <p className="text-xs text-text-muted mb-4">by {automation.creator}</p>

                            {/* Price & Action */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1">
                                    <DollarSign className="w-5 h-5 text-brand-red" />
                                    <span className="text-2xl font-bold gradient-text">{automation.price}</span>
                                </div>
                                <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
                                    <Download className="w-4 h-4" />
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More */}
                <div className="text-center mt-12">
                    <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 transform hover:scale-105">
                        Load More Automations
                    </button>
                </div>

                {/* Quick Stats */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center glass rounded-xl p-6">
                        <div className="text-2xl font-bold gradient-text">1000+</div>
                        <div className="text-text-muted text-sm">Automations</div>
                    </div>
                    <div className="text-center glass rounded-xl p-6">
                        <div className="text-2xl font-bold gradient-text">500+</div>
                        <div className="text-text-muted text-sm">Expert Creators</div>
                    </div>
                    <div className="text-center glass rounded-xl p-6">
                        <div className="text-2xl font-bold gradient-text">50K+</div>
                        <div className="text-text-muted text-sm">Happy Customers</div>
                    </div>
                    <div className="text-center glass rounded-xl p-6">
                        <div className="text-2xl font-bold gradient-text">99.9%</div>
                        <div className="text-text-muted text-sm">Success Rate</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Browse