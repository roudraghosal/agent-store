import React from 'react'
import { DollarSign, Globe, TrendingUp, Award, Users, Rocket } from 'lucide-react'

const FeaturesCreators = () => {
    const features = [
        {
            icon: DollarSign,
            title: "Passive Income",
            description: "Earn money while you sleep. Your automations work for you 24/7 across the globe.",
            stats: "Up to $50K/month"
        },
        {
            icon: Globe,
            title: "Global Reach",
            description: "Sell to customers worldwide. Our platform handles payments, taxes, and distribution.",
            stats: "190+ Countries"
        },
        {
            icon: TrendingUp,
            title: "Smart Analytics",
            description: "Track sales, customer feedback, and optimize your automations with detailed insights.",
            stats: "Real-time Data"
        },
        {
            icon: Award,
            title: "Creator Recognition",
            description: "Build your reputation as an automation expert and grow your personal brand.",
            stats: "Verified Badge"
        },
        {
            icon: Users,
            title: "Community Support",
            description: "Connect with other creators, share knowledge, and collaborate on projects.",
            stats: "10K+ Creators"
        },
        {
            icon: Rocket,
            title: "Marketing Support",
            description: "We help promote your automations through our marketing channels and SEO.",
            stats: "Free Promotion"
        }
    ]

    const incomeBreakdown = [
        { range: "$0 - $1K", percentage: "25%", description: "New creators getting started" },
        { range: "$1K - $10K", percentage: "45%", description: "Active creators with multiple automations" },
        { range: "$10K - $50K", percentage: "25%", description: "Top performers and automation experts" },
        { range: "$50K+", percentage: "5%", description: "Elite creators with premium automations" }
    ]

    const creatorStories = [
        {
            name: "Alex Rivera",
            role: "AI Engineer",
            earnings: "$32K/month",
            content: "Started as a side project, now it's my main income. The platform makes selling automations incredibly easy.",
            avatar: "AR"
        },
        {
            name: "Lisa Wang",
            role: "Marketing Automation Expert",
            earnings: "$18K/month",
            content: "Love how the platform handles everything - payments, support, marketing. I just focus on creating great automations.",
            avatar: "LW"
        },
        {
            name: "James Thompson",
            role: "Workflow Consultant",
            earnings: "$45K/month",
            content: "AgentZ Store transformed my consulting business. Now my expertise scales globally through automated sales.",
            avatar: "JT"
        }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark-card/10 to-dark-bg">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm font-medium mb-4">
                        🚀 For Creators
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-6">
                        Turn Your Skills Into <span className="gradient-red">Passive Income</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">
                        Join thousands of creators who are earning substantial passive income by sharing their automation expertise with the world.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105 group"
                        >
                            {/* Icon */}
                            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <feature.icon className="w-6 h-6 text-white" />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-text-primary mb-3">{feature.title}</h3>
                            <p className="text-text-secondary mb-4 leading-relaxed">{feature.description}</p>

                            {/* Stats */}
                            <div className="text-brand-red font-bold text-lg">{feature.stats}</div>
                        </div>
                    ))}
                </div>

                {/* Income Breakdown */}
                <div className="glass rounded-2xl p-8 mb-16">
                    <h3 className="text-2xl sm:text-3xl font-bold text-center gradient-text mb-8">
                        Creator Income Distribution
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {incomeBreakdown.map((tier, index) => (
                            <div key={index} className="text-center">
                                <div className="text-3xl font-bold text-brand-red mb-2">{tier.percentage}</div>
                                <div className="text-lg font-semibold text-text-primary mb-2">{tier.range}</div>
                                <div className="text-sm text-text-muted">{tier.description}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Creator Stories */}
                <div className="mb-16">
                    <h3 className="text-2xl sm:text-3xl font-bold text-center gradient-text mb-12">
                        Success Stories
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {creatorStories.map((story, index) => (
                            <div
                                key={index}
                                className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300"
                            >
                                {/* Earnings Badge */}
                                <div className="inline-flex items-center px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-bold mb-4">
                                    {story.earnings}
                                </div>

                                {/* Content */}
                                <p className="text-text-secondary mb-6 italic">"{story.content}"</p>

                                {/* Author */}
                                <div className="flex items-center">
                                    <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-white font-bold mr-3">
                                        {story.avatar}
                                    </div>
                                    <div>
                                        <div className="text-text-primary font-semibold">{story.name}</div>
                                        <div className="text-text-muted text-sm">{story.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Revenue Calculator */}
                <div className="glass rounded-2xl p-8 text-center">
                    <h3 className="text-2xl sm:text-3xl font-bold gradient-text mb-4">
                        Calculate Your Potential Earnings
                    </h3>
                    <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
                        Our top creators earn $10K-$50K per month. Your earnings depend on the quality and demand for your automations.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        <div className="text-center">
                            <div className="text-4xl font-bold text-green-400 mb-2">5</div>
                            <div className="text-text-primary font-semibold">Automations</div>
                            <div className="text-text-muted text-sm">Average per creator</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-green-400 mb-2">$197</div>
                            <div className="text-text-primary font-semibold">Average Price</div>
                            <div className="text-text-muted text-sm">Per automation</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-green-400 mb-2">$8.5K</div>
                            <div className="text-text-primary font-semibold">Monthly Potential</div>
                            <div className="text-text-muted text-sm">With regular sales</div>
                        </div>
                    </div>

                    <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover">
                        Start Selling Today →
                    </button>
                </div>
            </div>
        </section>
    )
}

export default FeaturesCreators