import React, { useState } from 'react'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'

const FAQ = () => {
    const [openItems, setOpenItems] = useState(new Set())

    const toggleItem = (index) => {
        const newOpenItems = new Set(openItems)
        if (newOpenItems.has(index)) {
            newOpenItems.delete(index)
        } else {
            newOpenItems.add(index)
        }
        setOpenItems(newOpenItems)
    }

    const generalFAQs = [
        {
            question: "What is AgentZ Store?",
            answer: "AgentZ Store is the world's first global marketplace for AI automations. Creators can sell their automation templates, while buyers can purchase proven solutions to streamline their business processes instantly."
        },
        {
            question: "How does AgentZ Store work?",
            answer: "Creators upload their automation templates with documentation. Our team reviews and verifies each submission. Once approved, buyers can browse, purchase, and deploy these automations in their own workflows within minutes."
        },
        {
            question: "What types of automations are available?",
            answer: "We offer automations across all business functions: customer support, sales & marketing, data processing, content creation, HR, project management, and more. From simple workflows to complex AI-powered systems."
        },
        {
            question: "Is it safe to use automations from the marketplace?",
            answer: "Yes, absolutely. Every automation undergoes rigorous security and quality testing by our expert team. We also provide detailed documentation, support, and a 30-day money-back guarantee for buyers."
        }
    ]

    const buyerFAQs = [
        {
            question: "How much do automations cost?",
            answer: "Automation prices range from $99 to $999, depending on complexity and value. This is significantly cheaper than custom development which typically costs $50K-$200K and takes months to complete."
        },
        {
            question: "How quickly can I deploy an automation?",
            answer: "Most automations can be deployed within 5-15 minutes. We provide detailed setup guides, video tutorials, and one-click import features for popular platforms like n8n, Zapier, and Make."
        },
        {
            question: "What if an automation doesn't work for my use case?",
            answer: "We offer a 30-day money-back guarantee. Additionally, many automations can be customized, and our community of creators is available to help with modifications or custom development."
        },
        {
            question: "Do I need technical skills to use these automations?",
            answer: "No technical skills required! Our automations come with step-by-step setup guides, video tutorials, and clear documentation. Most users can deploy automations without any coding knowledge."
        }
    ]

    const creatorFAQs = [
        {
            question: "How much can I earn as a creator?",
            answer: "Creator earnings vary widely. New creators typically earn $500-$2K per month, while established creators earn $10K-$50K monthly. Top creators have earned over $100K per month. You keep 70% of all sales revenue."
        },
        {
            question: "What do I need to submit an automation?",
            answer: "You need the automation files (workflow exports), detailed documentation, setup instructions, example use cases, and ideally a demo video. We provide templates and guidelines to help you create professional submissions."
        },
        {
            question: "How long does the review process take?",
            answer: "Our review process typically takes 3-7 business days. We test functionality, security, documentation quality, and overall user experience. If changes are needed, we provide detailed feedback for revisions."
        },
        {
            question: "Can I update my automations after they're published?",
            answer: "Yes, you can update your automations at any time. We encourage creators to improve their automations based on user feedback and changing requirements. Updates are re-reviewed for quality assurance."
        }
    ]

    const FAQSection = ({ title, faqs, category }) => (
        <div className="mb-12">
            <h3 className="text-2xl font-bold gradient-text mb-6 text-center">{title}</h3>
            <div className="space-y-4">
                {faqs.map((faq, index) => {
                    const itemKey = `${category}-${index}`
                    const isOpen = openItems.has(itemKey)

                    return (
                        <div
                            key={index}
                            className="glass rounded-xl overflow-hidden hover:border-brand-red/30 transition-all duration-300"
                        >
                            <button
                                onClick={() => toggleItem(itemKey)}
                                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-dark-card/20 transition-colors duration-200"
                            >
                                <span className="text-text-primary font-semibold pr-4">{faq.question}</span>
                                {isOpen ? (
                                    <ChevronUp className="w-5 h-5 text-brand-red flex-shrink-0" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-text-muted flex-shrink-0" />
                                )}
                            </button>

                            {isOpen && (
                                <div className="px-6 pb-4">
                                    <div className="border-t border-dark-border pt-4">
                                        <p className="text-text-secondary leading-relaxed">{faq.answer}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-bg">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center mb-4">
                        <HelpCircle className="w-12 h-12 text-brand-red mr-4" />
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
                            Frequently Asked Questions
                        </h2>
                    </div>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">
                        Find answers to common questions about AgentZ Store, how it works, and how to get started.
                    </p>
                </div>

                {/* FAQ Sections */}
                <FAQSection
                    title="General Questions"
                    faqs={generalFAQs}
                    category="general"
                />

                <FAQSection
                    title="For Buyers"
                    faqs={buyerFAQs}
                    category="buyers"
                />

                <FAQSection
                    title="For Creators"
                    faqs={creatorFAQs}
                    category="creators"
                />

                {/* Contact CTA */}
                <div className="glass rounded-2xl p-8 text-center">
                    <h3 className="text-2xl font-bold gradient-text mb-4">
                        Still Have Questions?
                    </h3>
                    <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
                        Can't find the answer you're looking for? Our support team is here to help you get started with AgentZ Store.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover">
                            Contact Support
                        </button>
                        <button className="border border-dark-border hover:border-brand-red text-text-primary font-bold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105">
                            Join Discord Community
                        </button>
                    </div>
                </div>

                {/* Popular Resources */}
                <div className="mt-16">
                    <h3 className="text-xl font-bold text-center gradient-text mb-8">
                        Popular Resources
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="glass rounded-xl p-6 text-center hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                            <div className="text-3xl mb-3">📚</div>
                            <h4 className="font-bold text-text-primary mb-2">Documentation</h4>
                            <p className="text-text-muted text-sm">Comprehensive guides for buyers and creators</p>
                        </div>

                        <div className="glass rounded-xl p-6 text-center hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                            <div className="text-3xl mb-3">🎥</div>
                            <h4 className="font-bold text-text-primary mb-2">Video Tutorials</h4>
                            <p className="text-text-muted text-sm">Step-by-step video guides and demos</p>
                        </div>

                        <div className="glass rounded-xl p-6 text-center hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                            <div className="text-3xl mb-3">💬</div>
                            <h4 className="font-bold text-text-primary mb-2">Community Forum</h4>
                            <p className="text-text-muted text-sm">Connect with other users and get help</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FAQ