import { useState, useEffect, useRef } from 'react';
import { getProjects } from '../utils/api';

const About = ({ profile }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [animatedText, setAnimatedText] = useState('');
    const [projectCount, setProjectCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const [skills, setSkills] = useState([]);
    const [statistics, setStatistics] = useState({
        yearsExperience: 3,
        successRate: 100,
        totalProjects: 0,
        totalCategories: 4,
        supportAvailability: '24/7'
    });
    const sectionRef = useRef(null);
    const timerRef = useRef(null);

    const bio = profile?.description || profile?.bio || 'Passionate developer with expertise in modern web technologies. I love creating innovative solutions and bringing ideas to life through clean, efficient code.';

    useEffect(() => {
        console.log('About component - Profile data:', profile);
        console.log('About component - Bio text:', bio);
        console.log('About component - hasAnimated:', hasAnimated);

        // Set visible immediately
        setIsVisible(true);

        // Always start typing animation if we have bio text
        if (bio && bio.length > 0) {
            // Reset state
            setAnimatedText('');
            setHasAnimated(false);

            const startDelay = setTimeout(() => {
                setHasAnimated(true);

                // Clear any existing timer
                if (timerRef.current) {
                    clearInterval(timerRef.current);
                }

                let index = 0;
                timerRef.current = setInterval(() => {
                    if (index <= bio.length) {
                        setAnimatedText(bio.slice(0, index));
                        index++;
                    } else {
                        clearInterval(timerRef.current);
                        timerRef.current = null;
                    }
                }, 50);
            }, 500); // Give more time for component to mount

            return () => {
                clearTimeout(startDelay);
                if (timerRef.current) {
                    clearInterval(timerRef.current);
                }
            };
        }
    }, [bio]); // Remove hasAnimated from dependencies to allow re-animation

    useEffect(() => {
        // Fetch project count, skills, and statistics
        const fetchData = async () => {
            try {
                const [projectsResponse, skillsResponse, statisticsResponse] = await Promise.all([
                    getProjects(),
                    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/skills`),
                    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/statistics`)
                ]);

                setProjectCount(projectsResponse.data.length);

                if (skillsResponse.ok) {
                    const skillsData = await skillsResponse.json();
                    setSkills(skillsData);
                } else {
                    // Fallback to default skills if API fails
                    setSkills([
                        {
                            name: 'Frontend Development',
                            description: 'Expert in building responsive and interactive user interfaces with modern frameworks'
                        },
                        {
                            name: 'Backend Development',
                            description: 'Proficient in server-side architecture, API design, and database management'
                        },
                        {
                            name: 'Database Design',
                            description: 'Skilled in designing scalable database schemas and optimizing query performance'
                        },
                        {
                            name: 'UI/UX Design',
                            description: 'Creating intuitive and visually appealing user experiences with design thinking'
                        },
                    ]);
                }

                if (statisticsResponse.ok) {
                    const statisticsData = await statisticsResponse.json();
                    setStatistics(statisticsData);
                }
            } catch (error) {
                console.error('Failed to fetch data:', error);
                setProjectCount(0);
                // Fallback to default skills
                setSkills([
                    {
                        name: 'Frontend Development',
                        description: 'Expert in building responsive and interactive user interfaces with modern frameworks'
                    },
                    {
                        name: 'Backend Development',
                        description: 'Proficient in server-side architecture, API design, and database management'
                    },
                    {
                        name: 'Database Design',
                        description: 'Skilled in designing scalable database schemas and optimizing query performance'
                    },
                    {
                        name: 'UI/UX Design',
                        description: 'Creating intuitive and visually appealing user experiences with design thinking'
                    },
                ]);
            }
        };

        fetchData();
    }, []);

    return (
        <section id="about" className="py-20 bg-white relative overflow-hidden" ref={sectionRef}>
            {/* Subtle top gradient fade from Statistics section */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent pointer-events-none"></div>
            
            {/* Background Decorations */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-100/50 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent-100/50 to-transparent rounded-full blur-3xl"></div>

                {/* Geometric patterns */}
                <div className="absolute top-20 left-10 w-12 h-12 border-2 border-primary-200/30 rotate-45"></div>
                <div className="absolute bottom-20 right-10 w-16 h-16 border-2 border-accent-200/30 rounded-full"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="opacity-100">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <span className="inline-block text-primary-600 text-sm font-semibold tracking-wider uppercase mb-2">
                            Our Story
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-primary-700 to-accent-600 bg-clip-text text-transparent">
                                About Us
                            </span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Bio Section */}
                        <div className="opacity-100">
                            <div className="bg-gradient-to-br from-neutral-50 to-white backdrop-blur-sm rounded-2xl p-8 border border-neutral-200 hover:border-primary-300 transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden">
                                {/* Decorative corner accent */}
                                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-100/50 to-transparent rounded-bl-full"></div>

                                <h3 className="text-2xl font-bold mb-6 text-primary-800 relative">
                                    Our Mission
                                </h3>

                                <div className="text-neutral-700 leading-relaxed text-lg min-h-[120px] relative">
                                    <p className="relative">
                                        {animatedText}
                                        {animatedText.length < bio.length && (
                                            <span className="inline-block w-0.5 h-6 bg-primary-500 ml-1 animate-cursor"></span>
                                        )}
                                    </p>
                                </div>

                                {/* Contact Info */}
                                <div className="mt-8 pt-6 border-t border-neutral-200">
                                    <div className="flex flex-wrap gap-4">
                                        <a href={`mailto:${profile?.email || 'your@email.com'}`} className="flex items-center space-x-2 text-neutral-600 hover:text-primary-600 transition-all duration-300 hover:scale-105">
                                            <div className="p-2 bg-primary-100 rounded-lg">
                                                <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                                                </svg>
                                            </div>
                                            <span className="text-sm font-medium">{profile?.email || 'your@email.com'}</span>
                                        </a>
                                        {profile?.phone && (
                                            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="flex items-center space-x-2 text-neutral-600 hover:text-accent-600 transition-all duration-300 hover:scale-105">
                                                <div className="p-2 bg-accent-100 rounded-lg">
                                                    <svg className="w-5 h-5 text-accent-600" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
                                                    </svg>
                                                </div>
                                                <span className="text-sm font-medium">{profile.phone}</span>
                                            </a>
                                        )}
                                        {profile?.location && (
                                            <div className="flex items-center space-x-2 text-neutral-600">
                                                <div className="p-2 bg-neutral-200 rounded-lg">
                                                    <svg className="w-5 h-5 text-neutral-600" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
                                                    </svg>
                                                </div>
                                                <span className="text-sm font-medium">{profile.location}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Skills Section */}
                        <div className="opacity-100">
                            <div className="bg-gradient-to-br from-neutral-50 to-white backdrop-blur-sm rounded-2xl p-8 border border-neutral-200 hover:border-accent-300 transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden">
                                {/* Decorative corner accent */}
                                <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-accent-100/50 to-transparent rounded-br-full"></div>

                                <h3 className="text-2xl font-bold mb-8 text-primary-800 relative">
                                    Core Competencies
                                </h3>

                                <div className="space-y-4">
                                    {skills.map((skill, index) => (
                                        <div
                                            key={skill.name}
                                            className="group bg-gradient-to-br from-white to-neutral-50 rounded-xl p-6 border-2 border-neutral-200 hover:border-primary-400 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
                                        >
                                            <div>
                                                <h4 className="text-lg font-bold text-primary-800 mb-2 group-hover:text-primary-900 transition-colors">
                                                    {skill.name}
                                                </h4>
                                                <p className="text-neutral-700 leading-relaxed text-sm mb-3">
                                                    {skill.description || 'Professional expertise in this technology'}
                                                </p>
                                                {skill.link && (
                                                    <a
                                                        href={skill.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                                                    >
                                                        <span>Learn More</span>
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                        </svg>
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
