import React, { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, ArrowRight } from 'lucide-react'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        type: 'general'
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        // Handle form submission
        console.log('Form submitted:', formData)
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <div className="min-h-screen bg-dark-bg py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold gradient-text mb-6">
                        Get In Touch
                    </h1>
                    <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                        Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Info */}
                    <div className="lg:col-span-1">
                        <div className="space-y-8">
                            <div className="glass rounded-2xl p-6">
                                <Mail className="w-8 h-8 text-brand-red mb-4" />
                                <h3 className="text-xl font-bold text-text-primary mb-2">Email Us</h3>
                                <p className="text-text-secondary mb-4">Get in touch via email</p>
                                <a href="mailto:support@agentzstore.com" className="text-brand-red hover:text-brand-red-hover transition-colors duration-300">
                                    support@agentzstore.com
                                </a>
                            </div>

                            <div className="glass rounded-2xl p-6">
                                <MessageCircle className="w-8 h-8 text-brand-red mb-4" />
                                <h3 className="text-xl font-bold text-text-primary mb-2">Live Chat</h3>
                                <p className="text-text-secondary mb-4">Chat with our support team</p>
                                <button className="text-brand-red hover:text-brand-red-hover transition-colors duration-300">
                                    Start Chat →
                                </button>
                            </div>

                            <div className="glass rounded-2xl p-6">
                                <Clock className="w-8 h-8 text-brand-red mb-4" />
                                <h3 className="text-xl font-bold text-text-primary mb-2">Response Time</h3>
                                <p className="text-text-secondary mb-2">We typically respond within:</p>
                                <ul className="text-text-secondary text-sm space-y-1">
                                    <li>• Email: 24 hours</li>
                                    <li>• Live Chat: Minutes</li>
                                    <li>• Enterprise: 4 hours</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="glass rounded-2xl p-8">
                            <h2 className="text-2xl font-bold gradient-text mb-6">Send us a message</h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Contact Type */}
                                <div>
                                    <label className="block text-text-primary font-semibold mb-3">
                                        What can we help you with?
                                    </label>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        {[
                                            { value: 'general', label: 'General Inquiry' },
                                            { value: 'support', label: 'Technical Support' },
                                            { value: 'sales', label: 'Sales Question' },
                                            { value: 'creator', label: 'Become Creator' }
                                        ].map((type) => (
                                            <button
                                                key={type.value}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, type: type.value })}
                                                className={`p-3 rounded-xl border-2 text-sm transition-all duration-300 ${formData.type === type.value
                                                        ? 'border-brand-red bg-brand-red/10 text-brand-red'
                                                        : 'border-dark-border hover:border-brand-red/50 text-text-secondary'
                                                    }`}
                                            >
                                                {type.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Name & Email */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-text-primary font-semibold mb-2">
                                            Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-text-primary placeholder-text-muted focus:border-brand-red focus:outline-none transition-all duration-300"
                                            placeholder="Your full name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-text-primary font-semibold mb-2">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-text-primary placeholder-text-muted focus:border-brand-red focus:outline-none transition-all duration-300"
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                </div>

                                {/* Subject */}
                                <div>
                                    <label htmlFor="subject" className="block text-text-primary font-semibold mb-2">
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-text-primary placeholder-text-muted focus:border-brand-red focus:outline-none transition-all duration-300"
                                        placeholder="What's this about?"
                                    />
                                </div>

                                {/* Message */}
                                <div>
                                    <label htmlFor="message" className="block text-text-primary font-semibold mb-2">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-text-primary placeholder-text-muted focus:border-brand-red focus:outline-none transition-all duration-300 resize-none"
                                        placeholder="Tell us more about your question or how we can help..."
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-6 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center justify-center"
                                >
                                    Send Message
                                    <Send className="ml-2 w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-20">
                    <h2 className="text-3xl font-bold gradient-text text-center mb-12">
                        Quick Answers
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            {
                                question: "How quickly will you respond?",
                                answer: "We respond to all inquiries within 24 hours, usually much faster during business hours."
                            },
                            {
                                question: "Do you offer phone support?",
                                answer: "Enterprise customers get priority phone support. Other users can use email or live chat."
                            },
                            {
                                question: "Can you help with custom automation?",
                                answer: "Yes! Our team can help with custom automation development for enterprise customers."
                            },
                            {
                                question: "How do I become a creator?",
                                answer: "Apply through our creator program. We'll review your application and automation expertise."
                            }
                        ].map((faq, index) => (
                            <div key={index} className="glass rounded-xl p-6 hover:border-brand-red/30 transition-all duration-300">
                                <h4 className="font-bold text-text-primary mb-3">{faq.question}</h4>
                                <p className="text-text-secondary">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact