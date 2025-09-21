import React, { useState } from 'react'
import { ArrowRight, CheckCircle, Star, Zap } from 'lucide-react'

const FinalCTA = () => {
    const [email, setEmail] = useState('')
    const [userType, setUserType] = useState('buyer')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!email) return

        setIsSubmitting(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))

        setIsSubmitted(true)
        setIsSubmitting(false)
    }

    const benefits = [
        "🚀 First access to 1000+ premium automations",
        "💰 Exclusive launch pricing (up to 70% off)",
        "🎯 Priority customer support",
        "🔥 Free automation templates worth $500",
        "📈 Early creator partner program access",
        "⚡ VIP community membership"
    ]

    const stats = [
        { number: "50K+", label: "Early Signups" },
        { number: "1000+", label: "Automation Templates" },
        { number: "500+", label: "Expert Creators" },
        { number: "$10M+", label: "Value Created" }
    ]

    if (isSubmitted) {
        return (
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-bg">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="glass rounded-2xl p-8 sm:p-12">
                        <div className="mb-8">
                            <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-4 animate-bounce" />
                            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
                                Welcome to AgentZ Store! 🎉
                            </h2>
                            <p className="text-lg text-text-secondary">
                                You're now on the exclusive waitlist. Get ready for the automation revolution!
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="glass rounded-xl p-6">
                                <h3 className="font-bold text-text-primary mb-3">What Happens Next?</h3>
                                <ul className="text-left space-y-2 text-text-secondary">
                                    <li className="flex items-center">
                                        <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                                        Confirmation email sent
                                    </li>
                                    <li className="flex items-center">
                                        <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                                        Launch updates weekly
                                    </li>
                                    <li className="flex items-center">
                                        <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                                        Early access in 2-4 weeks
                                    </li>
                                </ul>
                            </div>

                            <div className="glass rounded-xl p-6">
                                <h3 className="font-bold text-text-primary mb-3">Join Our Community</h3>
                                <div className="space-y-3">
                                    <button className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold py-2 px-4 rounded-lg transition-all duration-300">
                                        Join Discord
                                    </button>
                                    <button className="w-full bg-[#1DA1F2] hover:bg-[#0d8bd9] text-white font-bold py-2 px-4 rounded-lg transition-all duration-300">
                                        Follow on Twitter
                                    </button>
                                </div>
                            </div>
                        </div>

                        <p className="text-text-muted">
                            Want to refer friends? Share this link and get bonus rewards when we launch! 🎁
                        </p>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg via-dark-bg to-brand-red/5">
            <div className="max-w-6xl mx-auto">
                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="glass rounded-xl p-6 hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                                <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-text-muted text-sm">
                                    {stat.label}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main CTA */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center mb-6">
                        <Zap className="w-12 h-12 text-brand-red mr-4" />
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
                            Ready to Automate Everything?
                        </h2>
                    </div>

                    <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto mb-8">
                        Join 50,000+ forward-thinking businesses and creators who are already preparing for the automation revolution.
                        Be among the first to experience the future of work.
                    </p>

                    {/* Urgency Indicator */}
                    <div className="inline-flex items-center bg-brand-red/10 border border-brand-red/20 rounded-full px-6 py-2 mb-8">
                        <div className="w-2 h-2 bg-brand-red rounded-full mr-2 animate-pulse"></div>
                        <span className="text-brand-red font-semibold text-sm">
                            Launch in 2-4 weeks • Limited early access spots available
                        </span>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="glass rounded-2xl p-8 sm:p-12">
                        {/* Form */}
                        <form onSubmit={handleSubmit} className="mb-8">
                            {/* User Type Selection */}
                            <div className="mb-6">
                                <label className="block text-text-primary font-semibold mb-3">
                                    I'm interested in:
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setUserType('buyer')}
                                        className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${userType === 'buyer'
                                                ? 'border-brand-red bg-brand-red/10 text-text-primary'
                                                : 'border-dark-border hover:border-brand-red/50 text-text-secondary'
                                            }`}
                                    >
                                        <div className="font-bold mb-2">🛒 Buying Automations</div>
                                        <div className="text-sm">Save time & money with ready-made solutions</div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setUserType('creator')}
                                        className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${userType === 'creator'
                                                ? 'border-brand-red bg-brand-red/10 text-text-primary'
                                                : 'border-dark-border hover:border-brand-red/50 text-text-secondary'
                                            }`}
                                    >
                                        <div className="font-bold mb-2">⚡ Selling Automations</div>
                                        <div className="text-sm">Monetize your automation expertise</div>
                                    </button>
                                </div>
                            </div>

                            {/* Email Input */}
                            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                <div className="flex-1">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email address"
                                        className="w-full px-4 py-4 bg-dark-card border border-dark-border rounded-xl text-text-primary placeholder-text-muted focus:border-brand-red focus:outline-none transition-all duration-300"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting || !email}
                                    className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center justify-center min-w-[140px]"
                                >
                                    {isSubmitting ? (
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    ) : (
                                        <>
                                            Join Waitlist
                                            <ArrowRight className="ml-2 w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </div>

                            <p className="text-text-muted text-sm text-center">
                                No spam, ever. Unsubscribe with one click. Privacy policy applies.
                            </p>
                        </form>

                        {/* Benefits */}
                        <div className="mb-8">
                            <h3 className="text-xl font-bold gradient-text mb-6 text-center">
                                🎁 Exclusive Waitlist Benefits
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {benefits.map((benefit, index) => (
                                    <div key={index} className="flex items-center text-text-secondary">
                                        <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                                        <span>{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Social Proof */}
                        <div className="text-center">
                            <div className="flex items-center justify-center mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                ))}
                                <span className="ml-2 text-text-secondary">Trusted by 50,000+ professionals</span>
                            </div>

                            <div className="flex flex-wrap justify-center items-center gap-4 text-text-muted text-sm">
                                <span>✅ GDPR Compliant</span>
                                <span>•</span>
                                <span>🔒 Enterprise Security</span>
                                <span>•</span>
                                <span>⚡ 99.9% Uptime</span>
                                <span>•</span>
                                <span>💯 Money-back Guarantee</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Final Trust Signals */}
                <div className="mt-16 text-center">
                    <p className="text-text-muted mb-4">
                        Backed by leading investors and automation experts
                    </p>

                    <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
                        <div className="text-2xl font-bold">Y Combinator</div>
                        <div className="text-2xl font-bold">Sequoia</div>
                        <div className="text-2xl font-bold">a16z</div>
                        <div className="text-2xl font-bold">Google Ventures</div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FinalCTA