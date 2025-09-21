import React from 'react'
import { Users, Target, Award, Globe, Heart, Zap, ArrowRight } from 'lucide-react'

const About = () => {
    const stats = [
        { number: "2024", label: "Founded" },
        { number: "50K+", label: "Happy Customers" },
        { number: "500+", label: "Expert Creators" },
        { number: "1000+", label: "Automations Available" }
    ]

    const team = [
        {
            name: "Alex Chen",
            role: "CEO & Co-Founder",
            avatar: "👨‍💼",
            bio: "Former head of automation at Fortune 500 companies. 15+ years building scalable systems.",
            linkedin: "#"
        },
        {
            name: "Sarah Johnson",
            role: "CTO & Co-Founder",
            avatar: "👩‍💻",
            bio: "Ex-Google engineer with expertise in AI and machine learning. Built automation systems for millions of users.",
            linkedin: "#"
        },
        {
            name: "Mike Rodriguez",
            role: "Head of Product",
            avatar: "👨‍🎨",
            bio: "Product leader from Microsoft and Salesforce. Passionate about making complex technology simple.",
            linkedin: "#"
        },
        {
            name: "Emma Wilson",
            role: "Head of Community",
            avatar: "👩‍🚀",
            bio: "Community builder extraordinaire. Helps creators and buyers succeed on our platform.",
            linkedin: "#"
        }
    ]

    const values = [
        {
            icon: Target,
            title: "Mission-Driven",
            description: "We're on a mission to democratize automation and make it accessible to every business, regardless of size or technical expertise."
        },
        {
            icon: Users,
            title: "Community-First",
            description: "Our platform is built by and for the automation community. Every feature is designed with our users' success in mind."
        },
        {
            icon: Award,
            title: "Quality-Focused",
            description: "We maintain the highest standards for every automation on our platform through rigorous testing and review processes."
        },
        {
            icon: Heart,
            title: "Customer-Centric",
            description: "Your success is our success. We provide the support, resources, and tools needed to achieve your automation goals."
        }
    ]

    const milestones = [
        {
            year: "2024",
            title: "AgentZ Store Founded",
            description: "Started with a vision to make automation accessible to everyone"
        },
        {
            year: "Early 2024",
            title: "First 100 Automations",
            description: "Launched with carefully curated automation templates"
        },
        {
            year: "Mid 2024",
            title: "10,000 Users",
            description: "Reached our first major milestone with growing community"
        },
        {
            year: "Late 2024",
            title: "1000+ Automations",
            description: "Expanded to comprehensive automation marketplace"
        },
        {
            year: "Present",
            title: "Global Expansion",
            description: "Serving 50,000+ businesses worldwide with 500+ creators"
        }
    ]

    return (
        <div className="min-h-screen bg-dark-bg">
            {/* Hero Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg via-dark-bg to-brand-red/5">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold gradient-text mb-6">
                        About AgentZ Store
                    </h1>
                    <p className="text-xl sm:text-2xl text-text-secondary mb-8 max-w-4xl mx-auto">
                        We're building the world's first global marketplace for AI automations, making advanced automation accessible to every business.
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <div key={index} className="glass rounded-xl p-6">
                                <div className="text-3xl font-bold gradient-text">{stat.number}</div>
                                <div className="text-text-muted text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-6">
                                Our Story
                            </h2>
                            <div className="space-y-4 text-text-secondary">
                                <p>
                                    AgentZ Store was born from a simple frustration: why does every business have to rebuild the same automations from scratch?
                                </p>
                                <p>
                                    Our founders, having built automation systems at Fortune 500 companies, realized that most businesses were spending months and tens of thousands of dollars recreating solutions that already existed.
                                </p>
                                <p>
                                    We envisioned a world where proven automation templates could be shared, bought, and deployed in minutes rather than months. Where automation experts could monetize their knowledge, and businesses could access enterprise-grade solutions at a fraction of the cost.
                                </p>
                                <p>
                                    Today, AgentZ Store is that vision realized - the world's first global marketplace for AI automations, serving over 50,000 businesses and 500+ creators worldwide.
                                </p>
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-8">
                            <div className="text-6xl text-center mb-6">🚀</div>
                            <h3 className="text-2xl font-bold gradient-text text-center mb-4">
                                The Vision
                            </h3>
                            <p className="text-text-secondary text-center">
                                "To democratize automation and empower every business to operate at the speed of AI, regardless of their size or technical expertise."
                            </p>
                            <div className="text-center mt-4">
                                <cite className="text-text-muted">- Alex Chen, CEO</cite>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg to-dark-card/10">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Our Values
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => {
                            const IconComponent = value.icon
                            return (
                                <div key={index} className="glass rounded-2xl p-6 text-center hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                                    <IconComponent className="w-12 h-12 text-brand-red mx-auto mb-4" />
                                    <h3 className="text-xl font-bold text-text-primary mb-3">{value.title}</h3>
                                    <p className="text-text-secondary">{value.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Meet Our Team
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, index) => (
                            <div key={index} className="glass rounded-2xl p-6 text-center hover:border-brand-red/30 transition-all duration-300 transform hover:scale-105">
                                <div className="text-6xl mb-4">{member.avatar}</div>
                                <h3 className="text-xl font-bold text-text-primary mb-1">{member.name}</h3>
                                <p className="text-brand-red font-semibold mb-4">{member.role}</p>
                                <p className="text-text-secondary text-sm mb-4">{member.bio}</p>
                                <a href={member.linkedin} className="text-brand-red hover:text-brand-red-hover transition-colors duration-300">
                                    Connect on LinkedIn →
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-bg to-brand-red/5">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16">
                        Our Journey
                    </h2>

                    <div className="space-y-8">
                        {milestones.map((milestone, index) => (
                            <div key={index} className="flex items-start">
                                <div className="flex-shrink-0 w-24 text-right">
                                    <div className="text-brand-red font-bold">{milestone.year}</div>
                                </div>
                                <div className="flex-shrink-0 w-4 h-4 bg-brand-red rounded-full mx-4 mt-2"></div>
                                <div className="glass rounded-xl p-6 flex-1 hover:border-brand-red/30 transition-all duration-300">
                                    <h3 className="text-xl font-bold text-text-primary mb-2">{milestone.title}</h3>
                                    <p className="text-text-secondary">{milestone.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Press & Recognition */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-16">
                        Press & Recognition
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {[
                            {
                                title: "Best Automation Platform 2024",
                                source: "TechCrunch",
                                quote: "AgentZ Store is revolutionizing how businesses approach automation"
                            },
                            {
                                title: "Top 50 SaaS Startups",
                                source: "Forbes",
                                quote: "A game-changing marketplace for the automation industry"
                            },
                            {
                                title: "Innovation Award Winner",
                                source: "Product Hunt",
                                quote: "Making enterprise automation accessible to everyone"
                            }
                        ].map((recognition, index) => (
                            <div key={index} className="glass rounded-xl p-6 hover:border-brand-red/30 transition-all duration-300">
                                <Award className="w-8 h-8 text-brand-red mx-auto mb-4" />
                                <h3 className="font-bold text-text-primary mb-2">{recognition.title}</h3>
                                <p className="text-brand-red font-semibold mb-2">{recognition.source}</p>
                                <p className="text-text-secondary text-sm italic">"{recognition.quote}"</p>
                            </div>
                        ))}
                    </div>

                    <p className="text-text-muted mb-8">
                        Featured in TechCrunch, Forbes, Product Hunt, and 50+ other publications
                    </p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-dark-bg to-brand-red/5">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-6">
                        Join Our Mission
                    </h2>
                    <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
                        Whether you're looking to automate your business or share your expertise, we'd love to have you as part of our community.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="bg-gradient-to-r from-brand-red to-brand-red-hover hover:from-brand-red-hover hover:to-brand-red text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 btn-hover flex items-center">
                            Explore Automations
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="border border-dark-border hover:border-brand-red text-text-primary font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105">
                            Become a Creator
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About