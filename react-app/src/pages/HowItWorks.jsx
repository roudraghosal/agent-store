import React from 'react'
import HowItWorks from '../components/HowItWorks'
import Steps from '../components/Steps'
import { Play, CheckCircle, Users, Zap, Shield, Globe, ArrowRight } from 'lucide-react'

const HowItWorksPage = () => {
    const processSteps = [
        {
            step: "1",
            title: "Browse & Discover",
            description: "Explore our marketplace of 1000+ proven automation templates across all business functions",
            icon: Globe,
            details: [
                "Search by category, industry, or use case",
                "Read reviews and ratings from real users",
                "Preview automation workflows and documentation",
                "Filter by price, complexity, and platform"
            ]
        },
        {
            step: "2",
            title: "Purchase & Download",
            description: "Buy the automation that fits your needs with our secure, instant download system",
            icon: Shield,
            details: [
                "Secure payment processing",
                "Instant access to all files and documentation",
                "30-day money-back guarantee",
                "Lifetime updates included"
            ]
        },
        {
            step: "3",
            title: "Deploy & Configure",
            description: "Follow our step-by-step guides to deploy the automation in your existing systems",
            icon: Zap,
            details: [
                "Detailed setup instructions with screenshots",
                "Video tutorials for complex integrations",
                "One-click import for popular platforms",
                "Technical support if you get stuck"
            ]
        },
        {
            step: "4",
            title: "Monitor & Optimize",
            description: "Track performance, get insights, and optimize your automated workflows",
            icon: Users,
            details: [
                "Real-time performance dashboards",
                "Automated reporting and analytics",
                "Continuous optimization suggestions",
                "Community support and best practices"
            ]
        }
    ]

    const platforms = [
        { name: "Zapier", logo: "⚡", description: "Most popular automation platform" },
        { name: "Make (Integromat)", logo: "🔗", description: "Advanced visual automation" },
        { name: "n8n", logo: "🌐", description: "Open-source workflow automation" },
        { name: "Power Automate", logo: "⚙️", description: "Microsoft's automation solution" },
        { name: "IFTTT", logo: "🔄", description: "Simple trigger-action automation" },
        { name: "Bubble", logo: "💭", description: "No-code app development" },
        { name: "Webflow", logo: "🎨", description: "Visual web development" },
        { name: "Airtable", logo: "📊", description: "Database automation" }
    ]

    const benefits = [
        {
            icon: "💰",
            title: "Save Money",
            stat: "90% cheaper",
            description: "Than custom development"
        },
        {
            icon: "⏱️",
            title: "Save Time",
            stat: "5-15 minutes",
            description: "Average setup time"
        },
        {
            icon: "✅",
            title: "Proven Solutions",
            stat: "99.9% success rate",
            description: "Battle-tested automations"
        },
        {
            icon: "🛡️",
            title: "Risk-Free",
            stat: "30-day guarantee",
            description: "Full money-back promise"
        }
    ]

    return (
        <div className="min-h-screen bg-dark-bg">
            {/* Hero Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg via-dark-bg to-brand-red/5">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="flex items-center justify-center mb-6">
                        <Play className="w-12 h-12 text-brand-red mr-4" />
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold gradient-text">
                            How It Works
                        </h1>
                    </div>

                    <p className="text-xl sm:text-2xl text-text-secondary mb-8 max-w-4xl mx-auto">
                        From discovery to deployment in minutes. See how AgentZ Store makes automation accessible to everyone.
                    </p>

                    <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center mx-auto">
                        <Play className="mr-2 w-5 h-5" />
                        Watch Demo Video
                    </button>
                </div>
            </section>

            {/* Benefits Overview */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="glass rounded-2xl p-6 text-center hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                                <div className="text-4xl mb-4">{benefit.icon}</div>
                                <h3 className="text-xl font-bold text-text-primary mb-2">{benefit.title}</h3>
                                <div className="text-2xl font-bold gradient-text mb-2">{benefit.stat}</div>
                                <p className="text-text-secondary text-sm">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Detailed Process */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg to-dark-card/10">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        The Complete Process
                    </h2>

                    <div className="space-y-16">
                        {processSteps.map((step, index) => {
                            const IconComponent = step.icon
                            const isEven = index % 2 === 0

                            return (
                                <div key={index} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
                                    <div className="lg:w-1/2">
                                        <div className="glass rounded-2xl p-8">
                                            <div className="flex items-center mb-6">
                                                <div className="w-12 h-12 bg-gradient-to-r from-brand-red to-brand-red-hover rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                                                    {step.step}
                                                </div>
                                                <IconComponent className="w-8 h-8 text-brand-red" />
                                            </div>

                                            <h3 className="text-2xl font-bold text-text-primary mb-4">{step.title}</h3>
                                            <p className="text-text-secondary mb-6 text-lg">{step.description}</p>

                                            <ul className="space-y-3">
                                                {step.details.map((detail, detailIndex) => (
                                                    <li key={detailIndex} className="flex items-start">
                                                        <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                                                        <span className="text-text-secondary">{detail}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="lg:w-1/2">
                                        <div className="bg-gradient-to-br from-brand-red/10 to-brand-red/5 rounded-2xl p-8 border border-brand-red/20">
                                            <div className="text-6xl text-center mb-4">{step.icon === Globe ? "🌐" : step.icon === Shield ? "🛡️" : step.icon === Zap ? "⚡" : "👥"}</div>
                                            <div className="text-center">
                                                <h4 className="text-xl font-bold gradient-text mb-2">Step {step.step}</h4>
                                                <p className="text-text-muted">Interactive demo coming soon</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Supported Platforms */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Works With Your Favorite Platforms
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {platforms.map((platform, index) => (
                            <div key={index} className="glass rounded-xl p-6 text-center hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                                <div className="text-3xl mb-3">{platform.logo}</div>
                                <h4 className="font-bold text-text-primary mb-2">{platform.name}</h4>
                                <p className="text-text-muted text-sm">{platform.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-text-secondary mb-4">Can't find your platform?</p>
                        <button className="border border-dark-border hover:border-brand-red text-text-primary font-bold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105">
                            Request Platform Support
                        </button>
                    </div>
                </div>
            </section>

            {/* Original Components */}
            <HowItWorks />
            <Steps />

            {/* FAQ Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg to-brand-red/5">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Common Questions
                    </h2>

                    <div className="space-y-6">
                        {[
                            {
                                question: "How long does setup typically take?",
                                answer: "Most automations can be deployed within 5-15 minutes. Complex enterprise integrations may take 1-2 hours with our guided setup process."
                            },
                            {
                                question: "Do I need technical skills?",
                                answer: "No! Our automations come with step-by-step guides, video tutorials, and one-click imports. If you can follow instructions, you can deploy our automations."
                            },
                            {
                                question: "What if an automation doesn't work for me?",
                                answer: "We offer a 30-day money-back guarantee. Plus, most automations can be customized, and our community is always ready to help."
                            },
                            {
                                question: "How do I know an automation is high quality?",
                                answer: "Every automation is reviewed by our expert team for security, functionality, and documentation quality. Plus, you can read real user reviews and ratings."
                            }
                        ].map((faq, index) => (
                            <div key={index} className="glass rounded-xl p-6 hover:border-brand-red/30 transition-all duration-300">
                                <h4 className="font-bold text-text-primary mb-3 text-lg">{faq.question}</h4>
                                <p className="text-text-secondary">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-6">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
                        Join thousands of businesses already automating their workflows with AgentZ Store.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center">
                            Browse Automations
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="border border-dark-border hover:border-brand-red text-text-primary font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105">
                            Book a Demo
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default HowItWorksPage