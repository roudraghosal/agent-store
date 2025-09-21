import React from 'react'
import FeaturesCreators from '../components/FeaturesCreators'
import { Zap, DollarSign, Users, TrendingUp, Award, Globe, Clock, ArrowRight } from 'lucide-react'

const Creators = () => {
    const benefits = [
        {
            icon: DollarSign,
            title: "Earn $10K-$50K Monthly",
            description: "Top creators are earning $100K+ per month selling their automation expertise"
        },
        {
            icon: Users,
            title: "Global Audience",
            description: "Reach 50,000+ businesses worldwide looking for automation solutions"
        },
        {
            icon: Clock,
            title: "Passive Income",
            description: "Build once, sell forever. Your automations work while you sleep"
        },
        {
            icon: Award,
            title: "70% Revenue Share",
            description: "Keep 70% of all sales with transparent, real-time analytics"
        }
    ]

    const creatorJourney = [
        {
            step: "1",
            title: "Create Your Automation",
            description: "Build your automation using your favorite tools (n8n, Zapier, Make, etc.)",
            details: ["Use any automation platform", "Follow our best practices", "Test thoroughly"]
        },
        {
            step: "2",
            title: "Submit for Review",
            description: "Upload your automation with documentation and demo videos",
            details: ["Detailed setup guide", "Use case examples", "Demo video walkthrough"]
        },
        {
            step: "3",
            title: "Get Approved",
            description: "Our team reviews for quality, security, and user experience",
            details: ["3-7 day review process", "Quality & security checks", "Feedback if changes needed"]
        },
        {
            step: "4",
            title: "Start Earning",
            description: "Your automation goes live and starts generating passive income",
            details: ["Instant marketplace listing", "Real-time sales tracking", "Monthly payouts"]
        }
    ]

    const earningsExamples = [
        {
            category: "Customer Support",
            automation: "AI Chatbot Template",
            price: 299,
            monthlySales: 45,
            monthlyEarning: 9400,
            difficulty: "Medium"
        },
        {
            category: "E-commerce",
            automation: "Order Processing Flow",
            price: 199,
            monthlySales: 78,
            monthlyEarning: 10900,
            difficulty: "Easy"
        },
        {
            category: "Marketing",
            automation: "Lead Nurturing Sequence",
            price: 149,
            monthlySales: 95,
            monthlyEarning: 9900,
            difficulty: "Easy"
        },
        {
            category: "Finance",
            automation: "Invoice & Payment System",
            price: 399,
            monthlySales: 32,
            monthlyEarning: 8900,
            difficulty: "Hard"
        }
    ]

    const creatorSpotlight = [
        {
            name: "Alex Thompson",
            avatar: "👨‍💻",
            specialty: "E-commerce Automation",
            monthlyEarning: 45000,
            automations: 23,
            totalSales: 1250,
            quote: "I went from freelancing for $50/hour to earning $45K monthly in passive income. Best career move ever!",
            joinedDate: "Jan 2024"
        },
        {
            name: "Maria Garcia",
            avatar: "👩‍🔬",
            specialty: "Marketing Automation",
            monthlyEarning: 32000,
            automations: 18,
            totalSales: 890,
            quote: "AgentZ Store allowed me to scale my expertise globally. I'm helping thousands of businesses while earning great income.",
            joinedDate: "Mar 2024"
        },
        {
            name: "David Chen",
            avatar: "👨‍🎨",
            specialty: "Customer Support",
            monthlyEarning: 28000,
            automations: 15,
            totalSales: 650,
            quote: "From building one-off solutions to creating templates used by hundreds of companies worldwide.",
            joinedDate: "Feb 2024"
        }
    ]

    return (
        <div className="min-h-screen bg-dark-bg">
            {/* Hero Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg via-dark-bg to-brand-red/5">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="flex items-center justify-center mb-6">
                        <Zap className="w-12 h-12 text-brand-red mr-4" />
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold gradient-text">
                            For Creators
                        </h1>
                    </div>

                    <p className="text-xl sm:text-2xl text-text-secondary mb-8 max-w-4xl mx-auto">
                        Turn your automation expertise into a thriving business. Build once, sell forever to a global audience.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center">
                            Become a Creator
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="border border-dark-border hover:border-brand-red text-text-primary font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105">
                            Creator Guidelines
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { number: "$2.5M+", label: "Paid to Creators" },
                            { number: "500+", label: "Active Creators" },
                            { number: "1000+", label: "Automations Sold" },
                            { number: "70%", label: "Revenue Share" }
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
                        Why Become a Creator?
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

            {/* Creator Journey */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg to-dark-card/10">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Your Creator Journey
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {creatorJourney.map((step, index) => (
                            <div key={index} className="glass rounded-2xl p-6 text-center hover:border-brand-red/30 transition-all duration-300">
                                <div className="w-12 h-12 bg-gradient-to-r from-brand-red to-brand-red-hover rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                                    {step.step}
                                </div>
                                <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                                <p className="text-text-secondary mb-4">{step.description}</p>

                                <ul className="text-sm text-text-muted space-y-1">
                                    {step.details.map((detail, detailIndex) => (
                                        <li key={detailIndex} className="flex items-center">
                                            <div className="w-1 h-1 bg-brand-red rounded-full mr-2"></div>
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Earnings Examples */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Real Earnings Examples
                    </h2>

                    <div className="glass rounded-2xl p-8 mb-8">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-dark-border">
                                        <th className="py-4 text-text-primary">Automation</th>
                                        <th className="py-4 text-text-primary">Category</th>
                                        <th className="py-4 text-text-primary">Price</th>
                                        <th className="py-4 text-text-primary">Monthly Sales</th>
                                        <th className="py-4 text-text-primary">Monthly Earning</th>
                                        <th className="py-4 text-text-primary">Difficulty</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {earningsExamples.map((example, index) => (
                                        <tr key={index} className="border-b border-dark-border/50">
                                            <td className="py-4 text-text-primary font-semibold">{example.automation}</td>
                                            <td className="py-4 text-text-secondary">{example.category}</td>
                                            <td className="py-4 text-text-primary">${example.price}</td>
                                            <td className="py-4 text-text-secondary">{example.monthlySales} sales</td>
                                            <td className="py-4 text-brand-red font-bold">${example.monthlyEarning.toLocaleString()}</td>
                                            <td className="py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs ${example.difficulty === 'Easy' ? 'bg-green-500/10 text-green-400' :
                                                        example.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                                                            'bg-red-500/10 text-red-400'
                                                    }`}>
                                                    {example.difficulty}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <p className="text-center text-text-muted">
                        * Based on actual creator earnings. Results may vary. Creators keep 70% of all sales.
                    </p>
                </div>
            </section>

            {/* Creator Spotlight */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg to-brand-red/5">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Creator Spotlight
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {creatorSpotlight.map((creator, index) => (
                            <div key={index} className="glass rounded-2xl p-6 hover:border-brand-red/30 transition-all duration-300">
                                <div className="flex items-center mb-4">
                                    <div className="text-4xl mr-4">{creator.avatar}</div>
                                    <div>
                                        <h4 className="font-bold text-text-primary text-lg">{creator.name}</h4>
                                        <p className="text-text-muted text-sm">{creator.specialty}</p>
                                        <p className="text-text-muted text-xs">Joined {creator.joinedDate}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div className="text-center">
                                        <div className="text-xl font-bold gradient-text">${creator.monthlyEarning.toLocaleString()}</div>
                                        <div className="text-text-muted text-xs">Monthly Earnings</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-xl font-bold gradient-text">{creator.automations}</div>
                                        <div className="text-text-muted text-xs">Automations</div>
                                    </div>
                                </div>

                                <p className="text-text-secondary italic text-sm mb-4">"{creator.quote}"</p>

                                <div className="bg-brand-red/10 rounded-lg p-3">
                                    <p className="text-brand-red font-semibold text-sm">
                                        {creator.totalSales} total sales across all automations
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <FeaturesCreators />

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-dark-bg to-brand-red/5">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-6">
                        Ready to Start Your Creator Journey?
                    </h2>
                    <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
                        Join 500+ creators already earning passive income by sharing their automation expertise with the world.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center">
                            Apply to Become Creator
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="border border-dark-border hover:border-brand-red text-text-primary font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105">
                            Download Creator Guide
                        </button>
                    </div>

                    <p className="text-text-muted text-sm mt-6">
                        No upfront fees • 70% revenue share • Full creator support • Global marketplace
                    </p>
                </div>
            </section>
        </div>
    )
}

export default Creators