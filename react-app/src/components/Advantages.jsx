import React from 'react'
import {
    Shield,
    Clock,
    DollarSign,
    Globe,
    Users,
    Zap,
    TrendingUp,
    Award,
    Heart,
    CheckCircle2
} from 'lucide-react'

const Advantages = () => {
    const advantages = [
        {
            icon: Shield,
            title: "Verified Quality",
            description: "Every automation undergoes rigorous testing and security review before being listed.",
            stats: "99.9% uptime",
            color: "from-blue-500 to-blue-600"
        },
        {
            icon: Clock,
            title: "Save Time",
            description: "Deploy proven automations in minutes instead of building from scratch for months.",
            stats: "10x faster",
            color: "from-green-500 to-green-600"
        },
        {
            icon: DollarSign,
            title: "Cost Effective",
            description: "Pay once for automations instead of expensive custom development or consultants.",
            stats: "90% savings",
            color: "from-purple-500 to-purple-600"
        },
        {
            icon: Globe,
            title: "Global Reach",
            description: "Access automations from experts worldwide, available 24/7 in multiple languages.",
            stats: "190+ countries",
            color: "from-orange-500 to-orange-600"
        },
        {
            icon: Users,
            title: "Community Driven",
            description: "Join a thriving community of automation experts sharing knowledge and best practices.",
            stats: "50K+ members",
            color: "from-pink-500 to-pink-600"
        },
        {
            icon: Zap,
            title: "Instant Results",
            description: "Start seeing productivity gains immediately with automations that work out of the box.",
            stats: "Same day ROI",
            color: "from-red-500 to-red-600"
        }
    ]

    const comparisons = [
        {
            feature: "Time to Deploy",
            traditional: "3-6 months",
            agentz: "5 minutes",
            advantage: "1000x faster"
        },
        {
            feature: "Cost",
            traditional: "$50K - $200K",
            agentz: "$99 - $999",
            advantage: "99% cheaper"
        },
        {
            feature: "Risk",
            traditional: "High (untested)",
            agentz: "Low (proven)",
            advantage: "Risk-free"
        },
        {
            feature: "Support",
            traditional: "Limited",
            agentz: "24/7 community",
            advantage: "Always available"
        },
        {
            feature: "Updates",
            traditional: "Manual",
            agentz: "Automatic",
            advantage: "Stay current"
        }
    ]

    const testimonials = [
        {
            quote: "AgentZ Store saved us 6 months of development time and $100K in consulting fees.",
            author: "Sarah Chen",
            role: "CTO, TechStartup",
            company: "TechStartup Inc."
        },
        {
            quote: "The quality of automations is incredible. It's like having a team of experts at your fingertips.",
            author: "Michael Rodriguez",
            role: "Operations Director",
            company: "ScaleCorp"
        },
        {
            quote: "As a creator, I've earned over $50K in passive income. The platform handles everything.",
            author: "Lisa Park",
            role: "AI Consultant",
            company: "Independent"
        }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark-card/10 to-dark-bg">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-6">
                        Why Choose AgentZ Store?
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">
                        The smartest way to implement AI automations. Faster, cheaper, and more reliable than traditional development.
                    </p>
                </div>

                {/* Advantages Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                    {advantages.map((advantage, index) => (
                        <div
                            key={index}
                            className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105 group"
                        >
                            {/* Icon & Stats */}
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-12 h-12 bg-gradient-to-r ${advantage.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                    <advantage.icon className="w-6 h-6 text-white" />
                                </div>
                                <div className="text-brand-red font-bold text-sm">{advantage.stats}</div>
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-text-primary mb-3">{advantage.title}</h3>
                            <p className="text-text-secondary leading-relaxed">{advantage.description}</p>
                        </div>
                    ))}
                </div>

                {/* Comparison Table */}
                <div className="glass rounded-2xl p-8 mb-20">
                    <h3 className="text-2xl sm:text-3xl font-bold text-center gradient-text mb-12">
                        AgentZ Store vs Traditional Development
                    </h3>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-dark-border">
                                    <th className="text-left py-4 px-6 text-text-primary font-bold">Feature</th>
                                    <th className="text-left py-4 px-6 text-text-primary font-bold">Traditional</th>
                                    <th className="text-left py-4 px-6 text-text-primary font-bold">AgentZ Store</th>
                                    <th className="text-left py-4 px-6 text-text-primary font-bold">Advantage</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisons.map((comparison, index) => (
                                    <tr key={index} className="border-b border-dark-border/30 hover:bg-dark-card/20">
                                        <td className="py-4 px-6 text-text-primary font-semibold">{comparison.feature}</td>
                                        <td className="py-4 px-6 text-text-muted">{comparison.traditional}</td>
                                        <td className="py-4 px-6 text-green-400 font-semibold">{comparison.agentz}</td>
                                        <td className="py-4 px-6 text-brand-red font-bold">{comparison.advantage}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Social Proof */}
                <div className="mb-16">
                    <h3 className="text-2xl sm:text-3xl font-bold text-center gradient-text mb-12">
                        Trusted by Industry Leaders
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300"
                            >
                                <div className="flex items-center mb-4">
                                    <Heart className="w-5 h-5 text-brand-red mr-2" />
                                    <div className="flex space-x-1">
                                        {[...Array(5)].map((_, i) => (
                                            <div key={i} className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                                        ))}
                                    </div>
                                </div>

                                <p className="text-text-secondary mb-6 italic">"{testimonial.quote}"</p>

                                <div>
                                    <div className="text-text-primary font-semibold">{testimonial.author}</div>
                                    <div className="text-text-muted text-sm">{testimonial.role}</div>
                                    <div className="text-brand-red text-sm font-medium">{testimonial.company}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Key Stats */}
                <div className="glass rounded-2xl p-8 text-center">
                    <h3 className="text-2xl sm:text-3xl font-bold gradient-text mb-8">
                        Join the AI Automation Revolution
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
                        <div className="text-center">
                            <div className="text-4xl font-bold text-brand-red mb-2">50K+</div>
                            <div className="text-text-primary font-semibold">Templates</div>
                            <div className="text-text-muted text-sm">Ready to use</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-brand-red mb-2">25K+</div>
                            <div className="text-text-primary font-semibold">Creators</div>
                            <div className="text-text-muted text-sm">Building solutions</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-brand-red mb-2">100K+</div>
                            <div className="text-text-primary font-semibold">Businesses</div>
                            <div className="text-text-muted text-sm">Using automations</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-brand-red mb-2">$50M+</div>
                            <div className="text-text-primary font-semibold">Time Saved</div>
                            <div className="text-text-muted text-sm">In value generated</div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover">
                            Join as Buyer →
                        </button>
                        <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover">
                            Become a Creator →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Advantages