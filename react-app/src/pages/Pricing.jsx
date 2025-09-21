import React, { useState } from 'react'
import { Check, X, Star, Crown, Zap, ArrowRight } from 'lucide-react'

const Pricing = () => {
    const [billingCycle, setBillingCycle] = useState('monthly')

    const plans = [
        {
            name: "Starter",
            description: "Perfect for small businesses getting started",
            monthlyPrice: 29,
            yearlyPrice: 290,
            icon: Zap,
            color: "from-blue-500 to-blue-600",
            features: [
                "Access to 100+ automations",
                "Basic templates only",
                "Email support",
                "Community access",
                "Setup guides & documentation",
                "30-day money-back guarantee"
            ],
            limitations: [
                "No premium automations",
                "No priority support",
                "No custom integrations"
            ],
            popular: false
        },
        {
            name: "Professional",
            description: "Most popular for growing businesses",
            monthlyPrice: 99,
            yearlyPrice: 990,
            icon: Star,
            color: "from-brand-red to-brand-red-hover",
            features: [
                "Access to ALL 1000+ automations",
                "Premium & advanced templates",
                "Priority email & chat support",
                "Advanced community access",
                "Video tutorials & training",
                "Custom integration requests",
                "Performance analytics",
                "Team collaboration tools",
                "30-day money-back guarantee"
            ],
            limitations: [],
            popular: true
        },
        {
            name: "Enterprise",
            description: "Custom solution for large organizations",
            monthlyPrice: 299,
            yearlyPrice: 2990,
            icon: Crown,
            color: "from-purple-500 to-purple-600",
            features: [
                "Everything in Professional",
                "Dedicated success manager",
                "Custom automation development",
                "White-label solutions",
                "API access & webhooks",
                "SLA guarantees",
                "Advanced security features",
                "Training workshops",
                "24/7 phone support",
                "Custom contracts available"
            ],
            limitations: [],
            popular: false
        }
    ]

    return (
        <div className="min-h-screen bg-dark-bg py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold gradient-text mb-6">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
                        Choose the plan that fits your automation needs. All plans include our 30-day money-back guarantee.
                    </p>

                    {/* Billing Toggle */}
                    <div className="flex items-center justify-center mb-12">
                        <span className={`mr-3 ${billingCycle === 'monthly' ? 'text-text-primary' : 'text-text-muted'}`}>Monthly</span>
                        <button
                            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                            className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${billingCycle === 'yearly' ? 'bg-brand-red' : 'bg-dark-border'
                                }`}
                        >
                            <div className={`absolute w-5 h-5 bg-white rounded-full top-1 transition-transform duration-300 ${billingCycle === 'yearly' ? 'transform translate-x-8' : 'transform translate-x-1'
                                }`} />
                        </button>
                        <span className={`ml-3 ${billingCycle === 'yearly' ? 'text-text-primary' : 'text-text-muted'}`}>
                            Yearly
                            <span className="ml-1 text-green-400 text-sm">(Save 17%)</span>
                        </span>
                    </div>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {plans.map((plan, index) => {
                        const IconComponent = plan.icon
                        const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice

                        return (
                            <div key={index} className={`glass rounded-2xl p-8 relative hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105 ${plan.popular ? 'border-brand-red/50 ring-2 ring-brand-red/20' : ''
                                }`}>
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                        <span className="bg-gradient-to-r from-brand-red to-brand-red-hover text-white px-6 py-2 rounded-full text-sm font-bold">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className="text-center mb-8">
                                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center`}>
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-text-primary mb-2">{plan.name}</h3>
                                    <p className="text-text-secondary mb-6">{plan.description}</p>

                                    <div className="mb-4">
                                        <span className="text-4xl font-bold gradient-text">${price}</span>
                                        <span className="text-text-muted">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
                                    </div>

                                    {billingCycle === 'yearly' && (
                                        <p className="text-green-400 text-sm">
                                            Save ${(plan.monthlyPrice * 12) - plan.yearlyPrice} per year
                                        </p>
                                    )}
                                </div>

                                <div className="mb-8">
                                    <h4 className="font-semibold text-text-primary mb-4">What's included:</h4>
                                    <ul className="space-y-3">
                                        {plan.features.map((feature, featureIndex) => (
                                            <li key={featureIndex} className="flex items-start">
                                                <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                                                <span className="text-text-secondary text-sm">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {plan.limitations.length > 0 && (
                                        <div className="mt-6">
                                            <h4 className="font-semibold text-text-muted mb-3">Not included:</h4>
                                            <ul className="space-y-2">
                                                {plan.limitations.map((limitation, limitIndex) => (
                                                    <li key={limitIndex} className="flex items-start">
                                                        <X className="w-4 h-4 text-red-400 mr-3 mt-0.5 flex-shrink-0" />
                                                        <span className="text-text-muted text-sm">{limitation}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>

                                <button className={`w-full py-3 px-6 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${plan.popular
                                        ? 'bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white btn-hover'
                                        : 'border border-dark-border hover:border-brand-red text-text-primary hover:bg-brand-red/10'
                                    }`}>
                                    {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                                </button>
                            </div>
                        )
                    })}
                </div>

                {/* FAQ Section */}
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold gradient-text text-center mb-12">
                        Frequently Asked Questions
                    </h2>

                    <div className="space-y-6">
                        {[
                            {
                                question: "Can I change plans anytime?",
                                answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate your billing accordingly."
                            },
                            {
                                question: "What's included in the 30-day guarantee?",
                                answer: "If you're not completely satisfied with AgentZ Store within 30 days of purchase, we'll refund your money in full, no questions asked."
                            },
                            {
                                question: "Do you offer discounts for nonprofits or students?",
                                answer: "Yes! We offer 50% discounts for registered nonprofits and educational institutions. Contact our sales team for verification and discount codes."
                            },
                            {
                                question: "What payment methods do you accept?",
                                answer: "We accept all major credit cards, PayPal, and can arrange invoicing for enterprise customers. All payments are processed securely."
                            },
                            {
                                question: "Can I use automations after canceling?",
                                answer: "Yes! Any automations you've downloaded remain yours forever. You just won't have access to new automations or support after cancellation."
                            }
                        ].map((faq, index) => (
                            <div key={index} className="glass rounded-xl p-6 hover:border-brand-red/30 transition-all duration-300">
                                <h4 className="font-bold text-text-primary mb-3 text-lg">{faq.question}</h4>
                                <p className="text-text-secondary">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center mt-16">
                    <h3 className="text-2xl font-bold gradient-text mb-4">
                        Ready to Automate Your Business?
                    </h3>
                    <p className="text-text-secondary mb-8">
                        Start with our most popular Professional plan and save time today.
                    </p>
                    <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center mx-auto">
                        Start Free Trial
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Pricing