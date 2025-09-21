import React from 'react'
import {
    MessageSquare,
    BarChart3,
    Mail,
    ShoppingCart,
    Users,
    Calendar,
    FileText,
    Zap,
    Brain
} from 'lucide-react'

const UseCases = () => {
    const categories = [
        {
            icon: MessageSquare,
            title: "Customer Support",
            description: "Automate ticket routing, responses, and escalation workflows",
            examples: ["AI Chatbots", "Ticket Classification", "Response Templates"],
            color: "from-blue-500 to-blue-600"
        },
        {
            icon: BarChart3,
            title: "Sales & Marketing",
            description: "Lead generation, nurturing, and conversion automations",
            examples: ["Lead Scoring", "Email Campaigns", "Social Media"],
            color: "from-green-500 to-green-600"
        },
        {
            icon: Mail,
            title: "Email Marketing",
            description: "Sophisticated email workflows and personalization engines",
            examples: ["Drip Campaigns", "Segmentation", "A/B Testing"],
            color: "from-purple-500 to-purple-600"
        },
        {
            icon: ShoppingCart,
            title: "E-commerce",
            description: "Inventory management, order processing, and customer journeys",
            examples: ["Inventory Alerts", "Order Fulfillment", "Abandoned Cart"],
            color: "from-orange-500 to-orange-600"
        },
        {
            icon: Users,
            title: "HR & Recruiting",
            description: "Candidate screening, onboarding, and employee management",
            examples: ["Resume Screening", "Interview Scheduling", "Onboarding"],
            color: "from-pink-500 to-pink-600"
        },
        {
            icon: Calendar,
            title: "Project Management",
            description: "Task automation, reporting, and team collaboration workflows",
            examples: ["Task Assignment", "Progress Reports", "Deadline Alerts"],
            color: "from-indigo-500 to-indigo-600"
        },
        {
            icon: FileText,
            title: "Content Creation",
            description: "Automated content generation, editing, and distribution",
            examples: ["Blog Writing", "Social Posts", "SEO Optimization"],
            color: "from-yellow-500 to-yellow-600"
        },
        {
            icon: Zap,
            title: "Data Processing",
            description: "Data collection, transformation, and analysis automations",
            examples: ["Web Scraping", "Data Cleaning", "Report Generation"],
            color: "from-red-500 to-red-600"
        },
        {
            icon: Brain,
            title: "AI & Machine Learning",
            description: "AI-powered decision making and predictive analytics",
            examples: ["Predictive Analytics", "Image Recognition", "NLP Processing"],
            color: "from-teal-500 to-teal-600"
        }
    ]

    const popularAutomations = [
        {
            title: "LinkedIn Lead Generator",
            description: "Automatically find and message potential leads on LinkedIn",
            price: "$299",
            sales: "2,847",
            rating: 4.9
        },
        {
            title: "Email Drip Campaign Manager",
            description: "Complete email marketing automation with personalization",
            price: "$199",
            sales: "1,923",
            rating: 4.8
        },
        {
            title: "Customer Support Chatbot",
            description: "AI-powered chatbot for customer service automation",
            price: "$399",
            sales: "1,456",
            rating: 4.9
        },
        {
            title: "Social Media Scheduler",
            description: "Multi-platform social media posting and engagement",
            price: "$149",
            sales: "3,221",
            rating: 4.7
        }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-bg">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-6">
                        Automations for Every Business Need
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">
                        Discover proven automation templates across all industries and departments. From simple workflows to complex AI systems.
                    </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105 group cursor-pointer"
                        >
                            {/* Icon */}
                            <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                <category.icon className="w-6 h-6 text-white" />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-text-primary mb-3">{category.title}</h3>
                            <p className="text-text-secondary mb-4 leading-relaxed">{category.description}</p>

                            {/* Examples */}
                            <div className="flex flex-wrap gap-2">
                                {category.examples.map((example, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-dark-card text-text-muted text-sm rounded-full border border-dark-border"
                                    >
                                        {example}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Popular Automations */}
                <div className="glass rounded-2xl p-8">
                    <h3 className="text-2xl sm:text-3xl font-bold text-center gradient-text mb-12">
                        Most Popular Automations
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {popularAutomations.map((automation, index) => (
                            <div
                                key={index}
                                className="bg-dark-card rounded-xl p-6 border border-dark-border hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105 cursor-pointer"
                            >
                                {/* Header */}
                                <div className="flex justify-between items-start mb-3">
                                    <div className="text-brand-red font-bold text-xl">{automation.price}</div>
                                    <div className="flex items-center text-yellow-400">
                                        <span className="text-sm mr-1">{automation.rating}</span>
                                        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                            <path d="M10 15l-5.878 3.09 1.123-6.545L0.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Content */}
                                <h4 className="text-lg font-bold text-text-primary mb-2">{automation.title}</h4>
                                <p className="text-text-muted text-sm mb-4">{automation.description}</p>

                                {/* Stats */}
                                <div className="text-green-400 text-sm font-medium">
                                    {automation.sales} sales
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="text-center mt-12">
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover">
                            Browse All Categories →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default UseCases