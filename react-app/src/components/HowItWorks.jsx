import React from 'react'
import { Search, Download, Zap, DollarSign, Upload, Users } from 'lucide-react'

const HowItWorks = () => {
    const steps = [
        {
            icon: Search,
            title: "Browse & Discover",
            description: "Explore thousands of verified AI automation templates across different categories and use cases.",
            color: "text-blue-400"
        },
        {
            icon: Download,
            title: "Purchase & Download",
            description: "Buy the automation that fits your needs and download it instantly with full documentation.",
            color: "text-green-400"
        },
        {
            icon: Zap,
            title: "Deploy & Automate",
            description: "Deploy the automation in minutes and start saving hours of manual work immediately.",
            color: "text-yellow-400"
        },
        {
            icon: DollarSign,
            title: "Earn Revenue",
            description: "Creators earn passive income while buyers save time and money with proven solutions.",
            color: "text-brand-red"
        }
    ]

    const features = [
        {
            icon: Upload,
            title: "For Creators",
            description: "Upload your automations and earn passive income from your expertise.",
            items: ["Monetize your skills", "Global marketplace reach", "Automated payments"]
        },
        {
            icon: Users,
            title: "For Buyers",
            description: "Access proven automations that solve real business problems instantly.",
            items: ["Verified quality", "Instant deployment", "Money-back guarantee"]
        }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-bg">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-6">
                        How It Works
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">
                        The world's first marketplace where creators monetize AI automations and buyers access proven solutions instantly.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {steps.map((step, index) => (
                        <div key={index} className="relative group">
                            <div className="glass rounded-2xl p-6 h-full hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                                {/* Step Number */}
                                <div className="absolute -top-4 -left-4 w-8 h-8 bg-brand-red rounded-full flex items-center justify-center text-white font-bold text-sm">
                                    {index + 1}
                                </div>

                                {/* Icon */}
                                <div className={`${step.color} mb-4`}>
                                    <step.icon className="w-12 h-12" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                                <p className="text-text-secondary leading-relaxed">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="glass rounded-2xl p-8 hover:border-brand-red/30 transition-all duration-300">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center mr-4">
                                    <feature.icon className="w-6 h-6 text-brand-red" />
                                </div>
                                <h3 className="text-2xl font-bold gradient-text">{feature.title}</h3>
                            </div>

                            <p className="text-text-secondary mb-6 text-lg">{feature.description}</p>

                            <ul className="space-y-3">
                                {feature.items.map((item, itemIndex) => (
                                    <li key={itemIndex} className="flex items-center text-text-secondary">
                                        <div className="w-2 h-2 bg-brand-red rounded-full mr-3"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowItWorks