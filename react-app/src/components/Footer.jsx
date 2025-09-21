import React from 'react'
import {
    ArrowRight,
    Twitter,
    Linkedin,
    Github,
    Mail,
    MessageCircle,
    Bot,
    Heart,
    ExternalLink
} from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const footerLinks = {
        product: [
            { name: 'Browse Automations', href: '#' },
            { name: 'For Buyers', href: '#features-buyers' },
            { name: 'For Creators', href: '#features-creators' },
            { name: 'Pricing', href: '#pricing' },
            { name: 'API Documentation', href: '#' },
            { name: 'Roadmap', href: '#' }
        ],
        resources: [
            { name: 'Help Center', href: '#' },
            { name: 'Video Tutorials', href: '#' },
            { name: 'Community Forum', href: '#' },
            { name: 'Creator Guidelines', href: '#' },
            { name: 'Best Practices', href: '#' },
            { name: 'Success Stories', href: '#' }
        ],
        company: [
            { name: 'About Us', href: '#' },
            { name: 'Careers', href: '#' },
            { name: 'Press Kit', href: '#' },
            { name: 'Partner Program', href: '#' },
            { name: 'Affiliate Program', href: '#' },
            { name: 'Contact', href: '#' }
        ],
        legal: [
            { name: 'Privacy Policy', href: '#' },
            { name: 'Terms of Service', href: '#' },
            { name: 'Cookie Policy', href: '#' },
            { name: 'Security', href: '#' },
            { name: 'GDPR', href: '#' },
            { name: 'Refund Policy', href: '#' }
        ]
    }

    const socialLinks = [
        { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-[#1DA1F2]' },
        { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:text-[#0A66C2]' },
        { name: 'GitHub', icon: Github, href: '#', color: 'hover:text-white' },
        { name: 'Discord', icon: MessageCircle, href: '#', color: 'hover:text-[#5865F2]' }
    ]

    const integrations = [
        'Zapier', 'Make', 'n8n', 'Power Automate', 'IFTTT', 'Integromat',
        'Bubble', 'Webflow', 'Airtable', 'Notion', 'Slack', 'Discord'
    ]

    return (
        <footer className="bg-dark-bg border-t border-dark-border">
            {/* Newsletter Section */}
            <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-dark-bg to-dark-card/20">
                <div className="max-w-6xl mx-auto">
                    <div className="glass rounded-2xl p-8 sm:p-12 text-center">
                        <div className="flex items-center justify-center mb-6">
                            <Mail className="w-8 h-8 text-brand-red mr-3" />
                            <h3 className="text-2xl sm:text-3xl font-bold gradient-text">
                                Stay Updated with AgentZ
                            </h3>
                        </div>

                        <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
                            Get the latest updates on new automations, creator spotlights, and automation tips delivered to your inbox weekly.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-text-primary placeholder-text-muted focus:border-brand-red focus:outline-none transition-all duration-300"
                            />
                            <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center justify-center">
                                Subscribe
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                        {/* Brand Section */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center mb-6">
                                <Bot className="w-8 h-8 text-brand-red mr-3" />
                                <span className="text-2xl font-bold gradient-text">AgentZ Store</span>
                            </div>

                            <p className="text-text-secondary mb-6 leading-relaxed">
                                The world's first global marketplace for AI automations. Empowering businesses and creators to build the automated future.
                            </p>

                            <div className="flex space-x-4 mb-6">
                                {socialLinks.map((social) => {
                                    const IconComponent = social.icon
                                    return (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            className={`text-text-muted ${social.color} transition-colors duration-300 transform hover:scale-110`}
                                            aria-label={social.name}
                                        >
                                            <IconComponent className="w-6 h-6" />
                                        </a>
                                    )
                                })}
                            </div>

                            <div className="text-sm text-text-muted">
                                🌍 Available Worldwide
                                <br />
                                🔒 Enterprise-grade Security
                                <br />
                                ⚡ 99.9% Uptime Guaranteed
                            </div>
                        </div>

                        {/* Links Sections */}
                        <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div>
                                <h4 className="text-text-primary font-bold mb-4">Product</h4>
                                <ul className="space-y-2">
                                    {footerLinks.product.map((link) => (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                className="text-text-muted hover:text-brand-red transition-colors duration-300 text-sm flex items-center group"
                                            >
                                                {link.name}
                                                <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-text-primary font-bold mb-4">Resources</h4>
                                <ul className="space-y-2">
                                    {footerLinks.resources.map((link) => (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                className="text-text-muted hover:text-brand-red transition-colors duration-300 text-sm flex items-center group"
                                            >
                                                {link.name}
                                                <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-text-primary font-bold mb-4">Company</h4>
                                <ul className="space-y-2">
                                    {footerLinks.company.map((link) => (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                className="text-text-muted hover:text-brand-red transition-colors duration-300 text-sm flex items-center group"
                                            >
                                                {link.name}
                                                <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-text-primary font-bold mb-4">Legal</h4>
                                <ul className="space-y-2">
                                    {footerLinks.legal.map((link) => (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                className="text-text-muted hover:text-brand-red transition-colors duration-300 text-sm flex items-center group"
                                            >
                                                {link.name}
                                                <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Integrations */}
                    <div className="mb-12">
                        <h4 className="text-text-primary font-bold mb-4 text-center">
                            🔗 Seamlessly Integrates With
                        </h4>
                        <div className="flex flex-wrap justify-center items-center gap-4">
                            {integrations.map((integration) => (
                                <div
                                    key={integration}
                                    className="glass rounded-lg px-4 py-2 text-sm text-text-muted hover:text-text-primary hover:border-brand-red/30 transition-all duration-300 cursor-pointer"
                                >
                                    {integration}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                        <div className="text-center">
                            <div className="text-2xl font-bold gradient-text">50K+</div>
                            <div className="text-text-muted text-sm">Active Users</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold gradient-text">1000+</div>
                            <div className="text-text-muted text-sm">Automations</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold gradient-text">500+</div>
                            <div className="text-text-muted text-sm">Creators</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold gradient-text">$10M+</div>
                            <div className="text-text-muted text-sm">Revenue Generated</div>
                        </div>
                    </div>

                    {/* Bottom Section */}
                    <div className="border-t border-dark-border pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="text-text-muted text-sm mb-4 md:mb-0">
                                © {currentYear} AgentZ Store. All rights reserved.
                            </div>

                            <div className="flex items-center text-text-muted text-sm">
                                <span>Made with</span>
                                <Heart className="w-4 h-4 text-brand-red mx-1 fill-current animate-pulse" />
                                <span>by the AgentZ team</span>
                            </div>
                        </div>

                        <div className="mt-4 text-center text-xs text-text-muted">
                            <p>AgentZ Store is a trademark of AgentZ Inc. • Built for the automation revolution</p>
                            <p className="mt-1">🚀 Launching soon • Join the waitlist to be first in line</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer