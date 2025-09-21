import React from 'react'
import FeaturesBuyers from '../components/FeaturesBuyers'
import { ShoppingCart, Clock, DollarSign, Shield, Zap, Users, Star, ArrowRight } from 'lucide-react'

const Buyers = () => {
    const benefits = [
        {
            icon: Clock,
            title: "Save 100+ Hours Monthly",
            description: "Eliminate repetitive tasks and focus on high-value activities that grow your business"
        },
        {
            icon: DollarSign,
            title: "90% Cost Savings",
            description: "Pay $199-$999 instead of $50K-$200K for custom automation development"
        },
        {
            icon: Zap,
            title: "5-Minute Setup",
            description: "Deploy proven automations instantly with one-click installation and setup guides"
        },
        {
            icon: Shield,
            title: "30-Day Guarantee",
            description: "Risk-free purchase with full refund if the automation doesn't meet your needs"
        }
    ]

    const useCases = [
        {
            title: "E-commerce Business",
            description: "Automate order processing, inventory management, and customer service",
            automations: ["Order Fulfillment", "Inventory Sync", "Customer Support Chat"],
            savings: "$15K/month"
        },
        {
            title: "SaaS Company",
            description: "Streamline user onboarding, support tickets, and churn prevention",
            automations: ["User Onboarding", "Support Routing", "Churn Prediction"],
            savings: "$25K/month"
        },
        {
            title: "Marketing Agency",
            description: "Automate client reporting, social media, and lead generation",
            automations: ["Client Reports", "Social Scheduling", "Lead Qualification"],
            savings: "$12K/month"
        },
        {
            title: "Real Estate",
            description: "Automate lead capture, follow-ups, and property management",
            automations: ["Lead Capture", "Follow-up Sequences", "Property Alerts"],
            savings: "$8K/month"
        }
    ]

    const testimonials = [
        {
            name: "Sarah Chen",
            role: "CEO, TechStart Inc",
            avatar: "👩‍💼",
            quote: "AgentZ Store saved us $180K in development costs. We deployed 5 automations in one week that would have taken 6 months to build.",
            results: "300% efficiency increase"
        },
        {
            name: "Mike Rodriguez",
            role: "Operations Manager, RetailCorp",
            avatar: "👨‍💻",
            quote: "Our customer support response time went from 24 hours to 2 minutes. These automations are game-changers.",
            results: "92% faster response time"
        },
        {
            name: "Lisa Thompson",
            role: "Marketing Director, GrowthLabs",
            avatar: "👩‍🎨",
            quote: "We're processing 10x more leads with the same team size. The ROI is incredible - paid for itself in 2 weeks.",
            results: "1000% lead processing increase"
        }
    ]

    return (
        <div className="min-h-screen bg-dark-bg">
            {/* Hero Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg via-dark-bg to-brand-red/5">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="flex items-center justify-center mb-6">
                        <ShoppingCart className="w-12 h-12 text-brand-red mr-4" />
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold gradient-text">
                            For Buyers
                        </h1>
                    </div>

                    <p className="text-xl sm:text-2xl text-text-secondary mb-8 max-w-4xl mx-auto">
                        Stop spending months and $50K+ building automations. Get proven solutions that work in minutes, not months.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center">
                            Browse Automations
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="border border-dark-border hover:border-brand-red text-text-primary font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105">
                            Watch Demo
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { number: "50K+", label: "Businesses Automated" },
                            { number: "$500M+", label: "Development Costs Saved" },
                            { number: "1000+", label: "Ready Automations" },
                            { number: "99.9%", label: "Success Rate" }
                        ].map((stat, index) => (
                            <div key={index} className="glass rounded-xl p-4">
                                <div className="text-2xl font-bold gradient-text">{stat.number}</div>
                                <div className="text-text-muted text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Benefits */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Why Choose AgentZ Store?
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => {
                            const IconComponent = benefit.icon
                            return (
                                <div key={index} className="glass rounded-2xl p-6 text-center hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                                    <IconComponent className="w-12 h-12 text-brand-red mx-auto mb-4" />
                                    <h3 className="text-xl font-bold text-text-primary mb-3">{benefit.title}</h3>
                                    <p className="text-text-secondary">{benefit.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg to-dark-card/10">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Perfect for Every Business
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {useCases.map((useCase, index) => (
                            <div key={index} className="glass rounded-2xl p-8 hover:border-brand-red/30 transition-all duration-300">
                                <h3 className="text-2xl font-bold text-text-primary mb-4">{useCase.title}</h3>
                                <p className="text-text-secondary mb-6">{useCase.description}</p>

                                <div className="mb-6">
                                    <h4 className="font-semibold text-text-primary mb-3">Popular Automations:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {useCase.automations.map((automation, autoIndex) => (
                                            <span key={autoIndex} className="px-3 py-1 bg-brand-red/10 text-brand-red text-sm rounded-full">
                                                {automation}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="text-2xl font-bold gradient-text">
                                        {useCase.savings}
                                    </div>
                                    <div className="text-text-muted text-sm">Average savings</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Success Stories
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300">
                                <div className="flex items-center mb-4">
                                    <div className="text-3xl mr-3">{testimonial.avatar}</div>
                                    <div>
                                        <h4 className="font-bold text-text-primary">{testimonial.name}</h4>
                                        <p className="text-text-muted text-sm">{testimonial.role}</p>
                                    </div>
                                </div>

                                <div className="flex items-center mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                                    ))}
                                </div>

                                <p className="text-text-secondary italic mb-4">"{testimonial.quote}"</p>

                                <div className="bg-brand-red/10 rounded-lg p-3">
                                    <p className="text-brand-red font-semibold text-sm">
                                        Result: {testimonial.results}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <FeaturesBuyers />

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-dark-bg to-brand-red/5">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-6">
                        Ready to Automate Your Business?
                    </h2>
                    <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
                        Join 50,000+ businesses already saving time and money with AgentZ Store automations.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center">
                            Start Browsing
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="border border-dark-border hover:border-brand-red text-text-primary font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105">
                            Book a Demo
                        </button>
                    </div>

                    <p className="text-text-muted text-sm mt-6">
                        30-day money-back guarantee • No setup fees • Cancel anytime
                    </p>
                </div>
            </section>
        </div>
    )
}

export default Buyers