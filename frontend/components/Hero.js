import { useState, useEffect } from 'react';

const Hero = ({ name, bio }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    useEffect(() => {
        setIsVisible(true);

        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-50 via-white to-neutral-100">
            {/* Geometric Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03]">
                <div className="absolute inset-0" style={{
                    backgroundImage: `
                        linear-gradient(to right, #748873 1px, transparent 1px),
                        linear-gradient(to bottom, #748873 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px'
                }}></div>
            </div>

            {/* Elegant Floating Shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Large accent circles */}
                <div
                    className="absolute top-20 -right-20 w-96 h-96 rounded-full bg-gradient-to-br from-primary-500/10 to-transparent blur-3xl"
                    style={{ transform: `translateY(${scrollY * 0.3}px)` }}
                ></div>
                <div
                    className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-gradient-to-tr from-accent-400/10 to-transparent blur-3xl"
                    style={{ transform: `translateY(${-scrollY * 0.2}px)` }}
                ></div>

                {/* Geometric decorations */}
                <div className="absolute top-1/4 left-10 w-16 h-16 border-2 border-primary-300/30 rotate-45"></div>
                <div className="absolute bottom-1/4 right-10 w-12 h-12 border-2 border-accent-300/30 rounded-full"></div>
                <div className="absolute top-1/3 right-1/4 w-20 h-20 border-2 border-primary-400/20 rotate-12"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
                <div className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    {/* Professional Badge - Centered */}
                    <div className="mb-6 sm:mb-8 flex justify-center">
                        <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-white shadow-lg border border-neutral-200">
                            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></div>
                            <span className="text-xs sm:text-sm font-medium text-primary-700 tracking-wide uppercase whitespace-nowrap">
                                Global Excellence
                            </span>
                        </div>
                    </div>

                    {/* Main Heading - Centered with better spacing */}
                    <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 sm:mb-6 px-4">
                        <span className="bg-gradient-to-r from-primary-700 via-primary-600 to-accent-600 bg-clip-text text-transparent">
                            {name || 'Professional Portfolio'}
                        </span>
                    </h1>

                    {/* Subtitle - Centered */}
                    <div className={`transition-all duration-1000 delay-300 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <p className="text-sm sm:text-base md:text-xl text-neutral-700 max-w-3xl mx-auto leading-relaxed mb-3 sm:mb-4 px-6">
                            {bio || 'Delivering exceptional solutions with international standards and expertise.'}
                        </p>
                        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-neutral-500 mb-8 sm:mb-12 px-4">
                            <svg className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-center">Trusted by organizations worldwide</span>
                        </div>
                    </div>

                    {/* CTA Buttons - Centered */}
                    <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 transition-all duration-1000 delay-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <a
                            href="#projects"
                            className="w-full sm:w-auto group relative inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-1"
                        >
                            <span className="relative z-10">Explore Portfolio</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </a>

                        <a
                            href="#about"
                            className="w-full sm:w-auto group inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-primary-700 bg-white border-2 border-primary-600 rounded-lg transition-all duration-300 hover:bg-primary-50 hover:-translate-y-1"
                        >
                            <span>Learn More</span>
                            <svg className="ml-2 w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-primary-400 rounded-full flex justify-center p-2">
                    <div className="w-1 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
