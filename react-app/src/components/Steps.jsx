import React from 'react'
import { ArrowRight, CheckCircle } from 'lucide-react'

const Steps = () => {
    const buyerSteps = [
        {
            step: "1",
            title: "Browse & Search",
            description: "Explore our curated marketplace of AI automations. Use filters to find exactly what you need.",
            details: ["Search by category", "Read reviews", "Compare features"]
        },
        {
            step: "2",
            title: "Preview & Test",
            description: "View detailed documentation and test the automation with sample data before purchasing.",
            details: ["Live previews", "Sample outputs", "Technical specs"]
        },
        {
            step: "3",
            title: "Purchase & Download",
            description: "Secure checkout with instant access to automation files, documentation, and support.",
            details: ["Instant download", "Setup guides", "Video tutorials"]
        },
        {
            step: "4",
            title: "Deploy & Scale",
            description: "Import into your workflow tool and start automating. Scale across your entire organization.",
            details: ["One-click import", "Team sharing", "Performance tracking"]
        }
    ]

    const creatorSteps = [
        {
            step: "1",
            title: "Create & Package",
            description: "Build your automation and package it with clear documentation and examples.",
            details: ["Export workflows", "Write documentation", "Create video demos"]
        },
        {
            step: "2",
            title: "Submit & Review",
            description: "Submit your automation for quality review by our expert team.",
            details: ["Quality check", "Security scan", "Performance test"]
        },
        {
            step: "3",
            title: "List & Promote",
            description: "Once approved, your automation goes live with marketing support from our team.",
            details: ["SEO optimization", "Featured placement", "Social promotion"]
        },
        {
            step: "4",
            title: "Earn & Grow",
            description: "Start earning passive income and build your reputation as an automation expert.",
            details: ["70% revenue share", "Monthly payouts", "Creator analytics"]
        }
    ]

    const StepCard = ({ step, isCreator = false }) => (
        <div className="relative group">
            <div className="glass rounded-2xl p-6 h-full hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                {/* Step Number */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4 ${isCreator ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-gradient-to-r from-blue-500 to-blue-600'}`}>
                    {step.step}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                <p className="text-text-secondary mb-4 leading-relaxed">{step.description}</p>

                {/* Details */}
                <ul className="space-y-2">
                    {step.details.map((detail, i) => (
                        <li key={i} className="flex items-center text-text-muted text-sm">
                            <CheckCircle className="w-4 h-4 text-brand-red mr-2 flex-shrink-0" />
                            {detail}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Arrow connector (desktop only) */}
            {step.step !== "4" && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-text-muted" />
                </div>
            )}
        </div>
    )

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark-bg to-dark-card/10">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-6">
                        How to Get Started
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">
                        Whether you're looking to buy automations or sell your own, getting started is simple and straightforward.
                    </p>
                </div>

                {/* For Buyers */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-lg font-bold mb-4">
                            👥 For Buyers
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">
                            Start Automating in Minutes
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                        {buyerSteps.map((step, index) => (
                            <StepCard key={index} step={step} />
                        ))}
                    </div>
                </div>

                {/* For Creators */}
                <div className="mb-16">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-lg font-bold mb-4">
                            🚀 For Creators
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">
                            Start Earning Passive Income
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                        {creatorSteps.map((step, index) => (
                            <StepCard key={index} step={step} isCreator={true} />
                        ))}
                    </div>
                </div>

                {/* Timeline */}
                <div className="glass rounded-2xl p-8 text-center">
                    <h3 className="text-2xl sm:text-3xl font-bold gradient-text mb-8">
                        Launch Timeline
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-brand-red mb-2">Q1 2025</div>
                            <div className="text-lg font-semibold text-text-primary mb-2">Beta Launch</div>
                            <div className="text-text-muted">Invite-only access for early creators and buyers</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-brand-red mb-2">Q2 2025</div>
                            <div className="text-lg font-semibold text-text-primary mb-2">Public Launch</div>
                            <div className="text-text-muted">Full marketplace with advanced features</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-brand-red mb-2">Q3 2025</div>
                            <div className="text-lg font-semibold text-text-primary mb-2">Global Expansion</div>
                            <div className="text-text-muted">Multi-language support and local partnerships</div>
                        </div>
                    </div>

                    <div className="mt-8">
                        <p className="text-text-secondary mb-6">
                            Join the waitlist now to get early access and exclusive launch bonuses.
                        </p>
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover">
                            Secure Your Spot →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Steps