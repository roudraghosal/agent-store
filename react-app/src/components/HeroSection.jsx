import React, { useState } from 'react'
import { ChevronDown, Sparkles, Zap, Users } from 'lucide-react'

const HeroSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'Both'
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500))
            setSubmitted(true)
            setFormData({ name: '', email: '', role: 'Both' })
        } catch (error) {
            console.error('Error:', error)
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <section className="min-h-screen bg-dark-bg hero-pattern flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-2 h-2 bg-brand-red rounded-full animate-float opacity-60"></div>
                <div className="absolute top-40 right-20 w-1 h-1 bg-text-secondary rounded-full animate-float opacity-40" style={{ animationDelay: '2s' }}></div>
                <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-brand-red rounded-full animate-float opacity-50" style={{ animationDelay: '4s' }}></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 max-w-6xl mx-auto">
                {/* Logo/Brand */}
                <div className="mb-8 animate-fade-in-up">
                    <div className="inline-flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-brand-red to-brand-red-hover rounded-xl flex items-center justify-center animate-glow">
                            <Zap className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold gradient-text">AgentZ Store</h2>
                    </div>
                </div>

                {/* Main Headline */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
                    <span className="gradient-text">The World's First</span>
                    <br />
                    <span className="text-text-primary">Global Marketplace for</span>
                    <br />
                    <span className="gradient-red">AI Automations</span>
                </h1>

                {/* Subheadline */}
                <p className="text-lg sm:text-xl md:text-2xl text-text-secondary mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in-up">
                    Buy plug-and-play templates. Sell your AI agents. Earn passive income.
                </p>

                {/* Stats */}
                <div className="flex justify-center items-center space-x-8 mb-12 animate-fade-in-up">
                    <div className="flex items-center space-x-2">
                        <Users className="w-5 h-5 text-brand-red" />
                        <span className="text-text-secondary">10,000+ Creators</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Sparkles className="w-5 h-5 text-brand-red" />
                        <span className="text-text-secondary">50,000+ Templates</span>
                    </div>
                </div>

                {/* Waitlist Form */}
                <div className="max-w-4xl mx-auto animate-fade-in-up">
                    {!submitted ? (
                        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8">
                            <div className="flex flex-col lg:flex-row gap-4">
                                {/* Name Input */}
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Full Name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full p-4 bg-dark-card border border-dark-border rounded-xl text-text-primary placeholder-text-muted focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-all duration-300"
                                    />
                                </div>

                                {/* Email Input */}
                                <div className="flex-1">
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full p-4 bg-dark-card border border-dark-border rounded-xl text-text-primary placeholder-text-muted focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-all duration-300"
                                    />
                                </div>

                                {/* Role Selection */}
                                <div className="flex-1">
                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleInputChange}
                                        className="w-full p-4 bg-dark-card border border-dark-border rounded-xl text-text-primary focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-all duration-300"
                                    >
                                        <option value="Buyer">Buyer</option>
                                        <option value="Creator">Creator</option>
                                        <option value="Both">Both</option>
                                    </select>
                                </div>

                                {/* Submit Button */}
                                <div className="flex-none">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full lg:w-auto px-8 py-4 bg-gradient-to-r from-brand-red to-brand-red-hover text-white font-bold rounded-xl hover:from-brand-red-hover hover:to-brand-red transform hover:scale-105 transition-all duration-300 btn-hover disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <div className="flex items-center justify-center space-x-2">
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                <span>Joining...</span>
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-center space-x-2">
                                                <span>Join the Waitlist</span>
                                                <Sparkles className="w-5 h-5" />
                                            </div>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <p className="text-text-muted text-sm mt-4 text-center">
                                🚀 Join 25,000+ creators and buyers already on the waitlist
                            </p>
                        </form>
                    ) : (
                        <div className="glass rounded-2xl p-8 text-center animate-fade-in">
                            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Sparkles className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-text-primary mb-2">You're In! 🎉</h3>
                            <p className="text-text-secondary">
                                Thanks for joining the waitlist! We'll notify you as soon as AgentZ Store launches.
                            </p>
                        </div>
                    )}
                </div>

                {/* Scroll Indicator */}
                <div className="mt-16 animate-bounce">
                    <ChevronDown className="w-8 h-8 text-text-muted mx-auto cursor-pointer hover:text-brand-red transition-colors" />
                </div>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent pointer-events-none"></div>
        </section>
    )
}

export default HeroSection