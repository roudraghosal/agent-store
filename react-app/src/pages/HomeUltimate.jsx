import { useState } from 'react';
import analytics from '../utils/analytics';
import AgentZLogo from '../components/AgentZLogo';
import useLocalStorage from '../hooks/useLocalStorage';
import {
    Download,
    Play,
    Settings,
    Upload,
    CheckCircle,
    Bell,
    FileText,
    BarChart3,
    TrendingUp,
    Zap,
    Link2,
    Star,
    DollarSign,
    Award,
    Code,
    Globe
} from 'lucide-react';

const Home = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [signups, setSignups] = useLocalStorage('signups', []);

    const handleEmailSubmit = (e) => {
        e.preventDefault();
        if (email) {
            const newSignup = {
                id: Date.now(),
                email,
                type: 'email',
                timestamp: new Date().toISOString(),
                source: 'home_form'
            };
            setSignups([...signups, newSignup]);

            analytics.trackSignup('email', { email, source: 'home_form' });
            setIsSubmitted(true);
            setEmail('');

            setTimeout(() => {
                setIsSubmitted(false);
            }, 3000);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <section className="relative py-16 px-4 min-h-screen flex items-center justify-center">
                {/* Animated background grid */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/5 to-black"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>

                <div className="relative z-10 max-w-5xl mx-auto text-center">
                    <div className="mb-8">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 drop-shadow-2xl">
                            <span className="text-white">World's First</span><br />
                            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-500 bg-clip-text text-transparent italic font-black">
                                AI Agent Marketplace
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
                            Discover, buy & sell verified AI automations — plug-and-play solutions for any business.
                        </p>
                    </div>

                    {/* Email Signup */}
                    <div id="waitlist-form" className="max-w-md mx-auto mb-4">
                        <div className="flex flex-col sm:flex-row gap-3 bg-gray-900/50 p-2 rounded-2xl border border-gray-800">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter email to join waitlist"
                                className="flex-1 px-4 py-3 bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
                                required
                            />
                            <button
                                onClick={handleEmailSubmit}
                                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-all transform hover:scale-105 text-sm"
                            >
                                Get Early Access
                            </button>
                        </div>

                        {isSubmitted && (
                            <div className="mt-3 p-3 bg-green-900/20 border border-green-800 rounded-xl">
                                <p className="text-green-400 font-medium text-sm">
                                    ✓ Thank you! You've been added to our waitlist.
                                </p>
                            </div>
                        )}
                    </div>

                    <p className="text-gray-400 text-sm">
                        Launching soon. Early access available.
                    </p>
                </div>
            </section>

            {/* About AgentZ Store Section - NEW */}
            <section className="py-20 px-6 lg:px-8 min-h-screen flex items-center">
                <div className="max-w-7xl mx-auto w-full">
                    <div className="text-center mb-16">
                        <div className="flex justify-center mb-8">
                            <AgentZLogo size="large" />
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
                            <span className="text-white">Revolutionizing the </span>
                            <span className="bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent">Automation Industry</span>
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h3 className="text-3xl lg:text-4xl font-bold mb-6 text-white">Our Vision</h3>
                            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                                AgentZ Store is pioneering the future of work automation. We envision a world where anyone can access, customize, and deploy powerful AI workflows without needing years of technical expertise.
                            </p>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                By creating the world's first dedicated marketplace for AI agents and automation workflows, we're democratizing access to enterprise-grade automation tools and empowering creators to monetize their expertise.
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-red-900/20 to-pink-900/20 border border-red-500/30 rounded-2xl p-8 lg:p-10">
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div>
                                    <div className="text-2xl font-bold text-red-400 mb-1">10K+</div>
                                    <div className="text-sm text-gray-400">Workflows Ready</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-pink-400 mb-1">500+</div>
                                    <div className="text-sm text-gray-400">Verified Creators</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-red-400 mb-1">50+</div>
                                    <div className="text-sm text-gray-400">Platforms Supported</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-pink-400 mb-1">99%</div>
                                    <div className="text-sm text-gray-400">Success Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 text-center">
                            <div className="w-12 h-12 bg-red-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Star className="w-6 h-6 text-red-400" />
                            </div>
                            <h4 className="text-lg font-semibold mb-2">Quality First</h4>
                            <p className="text-gray-400 text-sm">Every workflow is tested, verified, and comes with comprehensive documentation.</p>
                        </div>
                        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 text-center">
                            <div className="w-12 h-12 bg-red-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Award className="w-6 h-6 text-red-400" />
                            </div>
                            <h4 className="text-lg font-semibold mb-2">Creator Success</h4>
                            <p className="text-gray-400 text-sm">We provide tools, analytics, and support to help creators build sustainable businesses.</p>
                        </div>
                        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 text-center">
                            <div className="w-12 h-12 bg-red-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Globe className="w-6 h-6 text-red-400" />
                            </div>
                            <h4 className="text-lg font-semibold mb-2">Global Impact</h4>
                            <p className="text-gray-400 text-sm">Connecting automation experts with businesses worldwide, fostering innovation.</p>
                        </div>
                    </div>

                    <div className="text-center">
                        <h3 className="text-2xl font-bold mb-4">
                            <span className="text-white">Why Choose </span>
                            <span className="bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent">AgentZ Store?</span>
                        </h3>
                        <p className="text-gray-300 text-lg italic max-w-3xl mx-auto leading-relaxed">
                            "We're not just building a marketplace - we're creating the infrastructure for the automation economy. Every feature, every security measure, every creator tool is designed with one goal: making automation accessible to everyone."
                        </p>
                        <div className="mt-6">
                            <span className="text-red-400 font-semibold">- The AgentZ Store Team</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Workflows That Just Work Section */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                                <span className="text-white">Workflows </span>
                                <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent italic">That</span><br />
                                <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent italic">Just</span><br />
                                <span className="bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent italic">Work</span>
                            </h2>

                            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                                Skip months of development. Get production-ready automations that deliver results from day one.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Download className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-2">JSON/YAML/XML workflows with setup guides</h3>
                                        <p className="text-gray-400 text-sm">Production-ready files with comprehensive documentation</p>
                                    </div>
                                </div>

                                <div className="p-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl border border-blue-500/30">
                                    <div className="flex items-start space-x-4">
                                        <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <Play className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold mb-2">Demo video walkthroughs</h3>
                                            <p className="text-gray-300 text-sm">Visual guides showing exactly how workflows operate</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Settings className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-2">Custom tweaks or full setup available</h3>
                                        <p className="text-gray-400 text-sm">Professional customization and implementation services</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Code Preview Window */}
                        <div className="relative">
                            <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl overflow-hidden">
                                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
                                    <div className="flex space-x-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <span className="text-sm text-gray-400">Workflow Preview</span>
                                </div>

                                <div className="p-4 font-mono text-sm">
                                    <div className="text-gray-500 mb-2">// Enterprise Lead Enrichment Pipeline</div>
                                    <div className="text-blue-400">"name"<span className="text-white">:</span> <span className="text-green-400">"Advanced Lead Enrichment"</span></div>
                                    <div className="text-blue-400">"platform"<span className="text-white">:</span> <span className="text-green-400">"n8n"</span></div>
                                    <div className="text-blue-400">"complexity"<span className="text-white">:</span> <span className="text-green-400">"Professional"</span></div>
                                    <div className="text-blue-400">"price"<span className="text-white">:</span> <span className="text-green-400">"$149"</span></div>
                                    <div className="text-blue-400">"rating"<span className="text-white">:</span> <span className="text-yellow-400">⭐⭐⭐⭐⭐ 4.9/5</span></div>
                                    <div className="text-blue-400">"downloads"<span className="text-white">:</span> <span className="text-green-400">8,247</span></div>
                                    <div className="text-blue-400">"demo_video"<span className="text-white">:</span> <span className="text-green-400">true</span></div>
                                    <div className="text-blue-400">"dfy_available"<span className="text-white">:</span> <span className="text-green-400">true</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Upload, Monetize, Scale Section */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Creator Dashboard */}
                        <div className="relative">
                            <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center space-x-2">
                                        <DollarSign className="w-5 h-5 text-green-400" />
                                        <span className="text-gray-400">Creator Dashboard</span>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <div className="text-3xl font-bold text-white mb-2">$12,847</div>
                                    <div className="text-gray-400 mb-1">Monthly earnings potential</div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                        <span className="text-green-400 text-sm">+34% from last month</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-xl">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                            <div>
                                                <div className="font-semibold text-sm">Lead Gen Pro Suite</div>
                                                <div className="text-xs text-gray-400">24 sold today</div>
                                            </div>
                                        </div>
                                        <div className="font-bold">$3,247</div>
                                    </div>

                                    <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-xl">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                            <div>
                                                <div className="font-semibold text-sm">E-commerce Automation</div>
                                                <div className="text-xs text-gray-400">18 downloads</div>
                                            </div>
                                        </div>
                                        <div className="font-bold">$2,156</div>
                                    </div>

                                    <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-xl">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                                            <div>
                                                <div className="font-semibold text-sm">Social Media Manager</div>
                                                <div className="text-xs text-gray-400">12 active subscriptions</div>
                                            </div>
                                        </div>
                                        <div className="font-bold">$4,891</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                                <span className="text-white">Upload, Monetize,</span><br />
                                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent italic">Scale</span>
                            </h2>

                            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                                Transform your automation expertise into a thriving global business with our creator-first platform.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span className="text-white font-bold text-sm">1</span>
                                    </div>
                                    <div>
                                        <div className="flex items-center space-x-2 mb-2">
                                            <DollarSign className="w-4 h-4 text-green-400" />
                                            <h3 className="text-lg font-semibold">Earn via one-time, subscription, or hybrid model</h3>
                                        </div>
                                        <p className="text-gray-400 text-sm">Flexible monetization options that scale with your business</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span className="text-white font-bold text-sm">2</span>
                                    </div>
                                    <div>
                                        <div className="flex items-center space-x-2 mb-2">
                                            <Award className="w-4 h-4 text-orange-400" />
                                            <h3 className="text-lg font-semibold">Portfolio with reviews, badges, and seller ranking</h3>
                                        </div>
                                        <p className="text-gray-400 text-sm">Build your reputation with transparent feedback systems</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span className="text-white font-bold text-sm">3</span>
                                    </div>
                                    <div>
                                        <div className="flex items-center space-x-2 mb-2">
                                            <Settings className="w-4 h-4 text-purple-400" />
                                            <h3 className="text-lg font-semibold">Offer 'DFY' (done-for-you) as upsell</h3>
                                        </div>
                                        <p className="text-gray-400 text-sm">Premium implementation services for higher earnings</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What can you build Section */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                            <span className="text-white">What can you </span>
                            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent italic">build</span>
                        </h2>
                        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                            Convert your n8n node spaghetti into customer facing products
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all group">
                            <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600/30 transition-all">
                                <Link2 className="w-6 h-6 text-blue-400" />
                            </div>
                            <h3 className="text-lg font-semibold mb-3">Workflow Automation</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                Task automation and approval systems tailored to specific business processes
                            </p>
                        </div>

                        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-orange-500/50 transition-all group">
                            <div className="w-12 h-12 bg-orange-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-600/30 transition-all">
                                <Bell className="w-6 h-6 text-orange-400" />
                            </div>
                            <h3 className="text-lg font-semibold mb-3">Notification & Alert Systems</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                Monitoring tools that track important metrics and notify teams when action is needed
                            </p>
                        </div>

                        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all group">
                            <div className="w-12 h-12 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600/30 transition-all">
                                <FileText className="w-6 h-6 text-purple-400" />
                            </div>
                            <h3 className="text-lg font-semibold mb-3">Content Generators</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                AI writing tools, content generators, and document automation that serve specific industries
                            </p>
                        </div>

                        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 transition-all group">
                            <div className="w-12 h-12 bg-green-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-600/30 transition-all">
                                <TrendingUp className="w-6 h-6 text-green-400" />
                            </div>
                            <h3 className="text-lg font-semibold mb-3">Sales & Marketing</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                Lead generation and lead qualification workflows that help businesses increase revenue
                            </p>
                        </div>

                        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-red-500/50 transition-all group">
                            <div className="w-12 h-12 bg-red-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-red-600/30 transition-all">
                                <BarChart3 className="w-6 h-6 text-red-400" />
                            </div>
                            <h3 className="text-lg font-semibold mb-3">Business Intelligence Apps</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                Custom dashboards and analytics tools that turn raw data into actionable insights
                            </p>
                        </div>

                        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all group">
                            <div className="w-12 h-12 bg-cyan-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-cyan-600/30 transition-all">
                                <Zap className="w-6 h-6 text-cyan-400" />
                            </div>
                            <h3 className="text-lg font-semibold mb-3">API Integration Hubs</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                Connect popular apps like Airtable, Slack, and HubSpot with custom business logic your customers need
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Launch in minutes Section */}
            <section className="py-20 px-6 lg:px-8 min-h-screen flex items-center">
                <div className="max-w-7xl mx-auto text-center w-full">
                    <div className="mb-16">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                            <span className="text-white">Launch in </span>
                            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent italic">minutes</span>
                        </h2>
                        <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
                            Go from workflow file to profitable SaaS in 2 simple steps
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16 max-w-4xl mx-auto">
                        {/* Step 1 - Active */}
                        <div className="relative group">
                            <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-2 border-blue-500 rounded-3xl p-8 lg:p-10 transform hover:scale-105 transition-all h-full">
                                <div className="text-center mb-8">
                                    <div className="text-sm text-blue-400 font-semibold mb-4">STEP 1</div>
                                    <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                        <Upload className="w-8 h-8 text-white" />
                                    </div>
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold mb-4">Upload the Workflow</h3>
                                <p className="text-gray-300 text-lg leading-relaxed">
                                    Submit your automation workflow to our platform for review and processing
                                </p>
                            </div>
                        </div>

                        {/* Step 2 - Active */}
                        <div className="relative group">
                            <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-2 border-green-500 rounded-3xl p-8 lg:p-10 transform hover:scale-105 transition-all h-full">
                                <div className="text-center mb-8">
                                    <div className="text-sm text-green-400 font-semibold mb-4">STEP 2</div>
                                    <div className="w-16 h-16 bg-green-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-8 h-8 text-white" />
                                    </div>
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold mb-4">Wait for Review and Accept</h3>
                                <p className="text-gray-300 text-lg leading-relaxed">
                                    Our team reviews your workflow for quality and compliance, then you accept the terms to go live
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Built for the Automation Economy */}
            <section className="py-16 px-4">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                        <span className="text-white">Built for the </span>
                        <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Automation Economy</span>
                    </h2>

                    <div className="mb-12">
                        <p className="text-lg text-gray-300 italic max-w-3xl mx-auto mb-8 leading-relaxed">
                            "AgentZ Store isn't just the pump, it's a curated ecosystem to buy, sell, and grow in the new automation-first world."
                        </p>

                        <p className="text-base text-gray-400 max-w-4xl mx-auto leading-relaxed">
                            While others focus on code repositories or basic marketplaces, we've built the first commerce-native platform for automation workflows. Every transaction is protected, every creator is verified, and every workflow is production-ready.
                        </p>
                    </div>

                    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 mb-12">
                        <h3 className="text-xl font-bold mb-6">Our Mission</h3>
                        <p className="text-base text-gray-300 italic max-w-3xl mx-auto leading-relaxed">
                            "To create the world's most trusted marketplace where automation creators and businesses connect, enabling the democratization of AI workflows and building the infrastructure for the automation economy."
                        </p>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-800 gap-4">
                        <div className="flex items-center space-x-2">
                            <AgentZLogo size="small" />
                        </div>

                        <div className="flex space-x-4 text-gray-400">
                            <a href="#" className="hover:text-white transition-colors">
                                <Globe className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-white transition-colors">
                                <Code className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-white transition-colors">
                                <FileText className="w-5 h-5" />
                            </a>
                        </div>

                        <div className="text-sm text-gray-500">
                            2025 AgentZ Store. All rights reserved.
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;