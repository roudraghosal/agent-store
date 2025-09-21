import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import AgentZLogo from './AgentZLogo';

const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToWaitlist = () => {
        document.getElementById('waitlist-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    const navigationItems = [
        { name: 'Home', path: '/' }
    ];

    return (
        <nav className="bg-black border-b border-gray-800 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center">
                            <AgentZLogo size="default" />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navigationItems.map((item, index) => (
                            <Link
                                key={index}
                                to={item.path}
                                className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white rounded-md hover:bg-gray-800 transition-colors"
                            >
                                {item.name}
                            </Link>
                        ))}

                        <div className="flex items-center space-x-3 ml-6">
                            <button
                                onClick={scrollToWaitlist}
                                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl text-sm font-medium transition-colors transform hover:scale-105"
                            >
                                Join Waitlist
                            </button>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-gray-600 hover:text-gray-900"
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-black border-t border-gray-800">
                    <div className="px-4 py-3 space-y-2">
                        {navigationItems.map((item, index) => (
                            <Link
                                key={index}
                                to={item.path}
                                className="block py-2 text-gray-300 hover:text-white font-medium"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}

                        <div className="border-t border-gray-800 pt-3 mt-3">
                            <button
                                className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl font-medium"
                                onClick={() => {
                                    setIsOpen(false);
                                    scrollToWaitlist();
                                }}
                            >
                                Join Waitlist
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navigation;