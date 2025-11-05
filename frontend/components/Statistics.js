import { useState, useEffect } from 'react';

const Statistics = () => {
    const [statistics, setStatistics] = useState([]);
    const [isVisible, setIsVisible] = useState(false);
    const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    // Color mapping function
    const getColorClass = (color) => {
        const colorMap = {
            'primary': 'text-primary-700',
            'accent': 'text-accent-700',
            'blue': 'text-blue-700',
            'green': 'text-green-700',
            'purple': 'text-purple-700',
            'pink': 'text-pink-700',
            'yellow': 'text-yellow-700',
            'red': 'text-red-700',
            'indigo': 'text-indigo-700',
            'cyan': 'text-cyan-700',
            'orange': 'text-orange-700',
            'teal': 'text-teal-700'
        };
        return colorMap[color] || 'text-primary-700';
    };

    useEffect(() => {
        const fetchStatistics = async () => {
            try {
                const response = await fetch(`${api}/api/statistics`);
                if (response.ok) {
                    const data = await response.json();
                    setStatistics(data.items || []);
                }
            } catch (error) {
                console.error('Failed to fetch statistics:', error);
                // Set default statistics if API fails
                setStatistics([
                    { value: '50+', label: 'Countries Served', color: 'primary' },
                    { value: '500+', label: 'Projects Delivered', color: 'primary' },
                    { value: '99%', label: 'Client Satisfaction', color: 'primary' },
                    { value: '24/7', label: 'Support Available', color: 'primary' }
                ]);
            }
        };

        fetchStatistics();

        // Intersection Observer for scroll animation
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                    }
                });
            },
            { threshold: 0.1 }
        );

        const element = document.getElementById('statistics-section');
        if (element) {
            observer.observe(element);
        }

        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, []);

    return (
        <section
            id="statistics-section"
            className="py-16 sm:py-20 bg-white relative"
        >
            {/* Subtle top gradient fade */}
            <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-neutral-50 to-transparent pointer-events-none"></div>
            
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-5xl mx-auto">
                        {statistics.length > 0 ? (
                            statistics.sort((a, b) => a.order - b.order).map((stat, index) => {
                                const colorClass = getColorClass(stat.color);
                                return (
                                    <div key={stat._id || index} className="text-center p-4">
                                        <div className={`text-3xl sm:text-4xl md:text-5xl font-bold ${colorClass} mb-2`}>
                                            {stat.value}
                                        </div>
                                        <div className="text-sm sm:text-base text-neutral-600">
                                            {stat.label}
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            // Fallback display while loading
                            [
                                { value: '50+', label: 'Countries Served', color: 'primary' },
                                { value: '500+', label: 'Projects Delivered', color: 'primary' },
                                { value: '99%', label: 'Client Satisfaction', color: 'primary' },
                                { value: '24/7', label: 'Support Available', color: 'primary' }
                            ].map((stat, index) => {
                                const colorClass = getColorClass(stat.color);
                                return (
                                    <div key={index} className="text-center p-4">
                                        <div className={`text-3xl sm:text-4xl md:text-5xl font-bold ${colorClass} mb-2`}>
                                            {stat.value}
                                        </div>
                                        <div className="text-sm sm:text-base text-neutral-600">
                                            {stat.label}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Statistics;
