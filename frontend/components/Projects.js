import { useState, useEffect, useRef } from 'react';
import ProjectCard from './ProjectCard';

const Projects = ({ projects }) => {
    const [isVisible, setIsVisible] = useState(true); // Always visible now
    const [filter, setFilter] = useState('all');
    const [filteredProjects, setFilteredProjects] = useState([]);
    const sectionRef = useRef(null);

    useEffect(() => {
        // Remove IntersectionObserver - components are always visible
    }, []);

    useEffect(() => {
        if (projects && projects.length > 0) {
            if (filter === 'all') {
                setFilteredProjects(projects);
            } else {
                setFilteredProjects(
                    projects.filter(project =>
                        project.tags && project.tags.some(tag =>
                            tag.toLowerCase().includes(filter.toLowerCase())
                        )
                    )
                );
            }
        }
    }, [projects, filter]);

    // Extract unique categories from all project tags
    const categories = ['all'];
    if (projects && projects.length > 0) {
        const allTags = projects.reduce((acc, project) => {
            if (project.tags) {
                return [...acc, ...project.tags];
            }
            return acc;
        }, []);
        const uniqueTags = [...new Set(allTags)];
        categories.push(...uniqueTags.slice(0, 4)); // Limit to 4 categories + 'all'
    }

    return (
        <section id="projects" className="py-20 bg-gradient-to-br from-neutral-50 via-white to-neutral-100 relative overflow-hidden" ref={sectionRef}>
            {/* Subtle top gradient fade from About section */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent pointer-events-none"></div>
            
            {/* Background Decorations */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-primary-100/30 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent-100/30 to-transparent rounded-full blur-3xl"></div>

                {/* Geometric patterns */}
                <div className="absolute top-20 right-20 w-16 h-16 border-2 border-primary-200/30 rotate-12"></div>
                <div className="absolute bottom-20 left-20 w-12 h-12 border-2 border-accent-200/30 rounded-full"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-primary-600 text-sm font-semibold tracking-wider uppercase mb-2">
                        Our Work
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-primary-700 to-accent-600 bg-clip-text text-transparent">
                            Featured Projects
                        </span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-8"></div>
                    <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
                        Delivering excellence through innovative solutions and cutting-edge technology
                    </p>
                </div>

                {/* Filter Buttons */}
                {categories.length > 1 && (
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {categories.map((category, index) => (
                            <button
                                key={category}
                                onClick={() => setFilter(category)}
                                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 relative overflow-hidden ${filter === category
                                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg shadow-primary-500/30'
                                    : 'bg-white text-neutral-700 hover:bg-neutral-50 border-2 border-neutral-200 hover:border-primary-300'
                                    }`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {category === 'all' ? 'All Projects' : category.charAt(0).toUpperCase() + category.slice(1)}
                                </span>
                            </button>
                        ))}
                    </div>
                )}

                {/* Projects Grid */}
                <div className="opacity-100">
                    {(filteredProjects && filteredProjects.length > 0) ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                                {filteredProjects.map((project, index) => (
                                    <div key={project._id}>
                                        <ProjectCard project={project} />
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 mx-auto mb-6 bg-neutral-100 rounded-full flex items-center justify-center">
                                <svg className="w-10 h-10 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-neutral-700 mb-2">No Projects Found</h3>
                            <p className="text-neutral-500">
                                {filter === 'all'
                                    ? "No projects available at the moment."
                                    : `No projects found for "${filter}" category.`
                                }
                            </p>
                            {filter !== 'all' && (
                                <button
                                    onClick={() => setFilter('all')}
                                    className="mt-4 text-primary-600 hover:text-primary-700 font-medium transition-colors"
                                >
                                    View all projects
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Projects;
