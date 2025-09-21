import React from 'react'
import { Shield, Clock, Zap, Headphones, Star, TrendingUp } from 'lucide-react'

const FeaturesBuyers = () => {
    const features = [
        {
            icon: Shield,
            title: "Verified Quality",
            description: "Every automation is tested and verified by our expert team before being listed.",
            stats: "99.9% Success Rate"
        },
        {
            icon: Clock,
            title: "Instant Deployment",
            description: "Deploy automations in minutes with detailed documentation and support.",
            stats: "5 Min Setup"
        },
        {
            icon: Zap,
            title: "Proven Solutions",
            description: "Access automations that have already saved thousands of hours for other businesses.",
            stats: "10,000+ Hours Saved"
        },
        {
            icon: Headphones,
            title: "Expert Support",
            description: "Get help from automation creators and our support team whenever you need it.",
            stats: "24/7 Support"
        },
        {
            icon: Star,
            title: "Money-Back Guarantee",
            description: "If an automation doesn't work as advertised, get your money back within 30 days.",
            stats: "30-Day Guarantee"
        },
        {
            icon: TrendingUp,
            title: "ROI Tracking",
            description: "Track time saved and efficiency gains with built-in analytics and reporting.",
            stats: "Average 300% ROI"
        }
    ]

    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "Marketing Director",
            company: "TechFlow",
            content: "AgentZ Store saved us 40 hours per week on lead qualification. The ROI was immediate.",
            avatar: "SJ"
        },
        {
            name: "Mike Chen",
            role: "Operations Manager",
            company: "DataCorp",
            content: "Found the perfect automation for our workflow. Setup was seamless and results were instant.",
            avatar: "MC"
        },
        {
            name: "Emma Davis",
            role: "CEO",
            company: "StartupXYZ",
            content: "As a small business, these automations gave us enterprise-level capabilities at a fraction of the cost.",
            avatar: "ED"
        }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark-bg to-dark-card/10">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium mb-4">
                        👥 For Buyers
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-6">
                        Why Buyers Love <span className="gradient-red">AgentZ Store</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">
                        Access premium AI automations that have been tested, verified, and proven to deliver results for businesses like yours.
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
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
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

                {/* Testimonials */}
                <div className="mb-16">
                    <h3 className="text-2xl sm:text-3xl font-bold text-center gradient-text mb-12">
                        What Our Buyers Say
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300"
                            >
                                {/* Stars */}
                                <div className="flex space-x-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                                    ))}
                                </div>

                                {/* Content */}
                                <p className="text-text-secondary mb-6 italic">"{testimonial.content}"</p>

                                {/* Author */}
                                <div className="flex items-center">
                                    <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-white font-bold mr-3">
                                        {testimonial.avatar}
                                    </div>
                                    <div>
                                        <div className="text-text-primary font-semibold">{testimonial.name}</div>
                                        <div className="text-text-muted text-sm">{testimonial.role} at {testimonial.company}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="glass rounded-2xl p-8 text-center">
                    <h3 className="text-2xl sm:text-3xl font-bold gradient-text mb-4">
                        Ready to Transform Your Business?
                    </h3>
                    <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
                        Join thousands of businesses that are already saving time and money with AI automations from AgentZ Store.
                    </p>
                    <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover">
                        Browse Automations →
                    </button>
                </div>
            </div>
        </section>
    )
}

export default FeaturesBuyers