import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = ({ profile }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    const appName = profile?.name ? `${profile.name} Portfolio` : 'Portfolio';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Update active section based on scroll position
            const sections = ['hero', 'about', 'projects'];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });
            setActiveSection(current || '');
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#about', label: 'About' },
        { href: '#projects', label: 'Projects' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-neutral-200 shadow-lg'
            : 'bg-white/80 backdrop-blur-sm'
            }`}>
            {/* Animated top border */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500"></div>

            <div className="container mx-auto px-6">
                <div className="flex justify-between items-center py-4">
                    {/* Enhanced Logo */}
                    <Link href="/" className="group flex items-center space-x-3">
                        <div className="relative w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg flex items-center justify-center overflow-hidden shadow-md">
                            <span className="text-white font-bold text-lg relative z-10">{profile?.name ? profile.name.charAt(0).toUpperCase() : 'P'}</span>
                            {/* Logo animation overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-accent-600 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary-700 to-accent-600 bg-clip-text text-transparent group-hover:from-primary-800 group-hover:to-accent-700 transition-all duration-300">
                            {appName}
                        </span>
                    </Link>

                    {/* Enhanced Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link, index) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className={`relative px-4 py-2 font-medium transition-all duration-300 hover:text-primary-600 group ${activeSection === link.href.slice(1) ? 'text-primary-600' : 'text-neutral-700'
                                    }`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {/* Link text with hover effect */}
                                <span className="relative z-10">{link.label}</span>

                                {/* Bottom indicator line */}
                                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 transform transition-transform duration-300 ${activeSection === link.href.slice(1) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                    }`}></span>
                            </a>
                        ))}

                        {/* Enhanced CTA Button */}
                        <a
                            href="mailto:hosearakan1226@gmail.com?subject=Hello, I wanted to get in touch&body=Insert your message here!"
                            className="group relative inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 transform hover:-translate-y-0.5"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Contact Us
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center"
                    >
                        <span className={`w-6 h-0.5 bg-primary-700 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                        <span className={`w-6 h-0.5 bg-primary-700 my-1 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`w-6 h-0.5 bg-primary-700 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                    <div className="py-4 space-y-2 border-t border-neutral-200 bg-white/95 backdrop-blur-xl rounded-b-xl">
                        {navLinks.map((link, index) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-4 py-3 text-neutral-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-300 transform hover:translate-x-2"
                                style={{ transitionDelay: `${index * 50}ms` }}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block px-4 py-3 text-center bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 mt-4"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
