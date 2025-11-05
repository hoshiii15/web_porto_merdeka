import { useState, useEffect } from 'react';

const ProjectTable = ({ projects, onEdit, onDelete, isLoading }) => {
    if (isLoading) {
        return (
            <div className="bg-white rounded-lg p-6 border border-neutral-200">
                <div className="animate-pulse">
                    <div className="h-6 bg-neutral-200 rounded mb-4"></div>
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-4 bg-neutral-200 rounded"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (!projects || projects.length === 0) {
        return (
            <div className="bg-white rounded-lg p-6 text-center border border-neutral-200">
                <p className="text-neutral-500">No projects found.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg overflow-hidden border border-neutral-200">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-neutral-200">
                    <thead className="bg-neutral-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-neutral-600 uppercase tracking-wider">
                                Project
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-neutral-600 uppercase tracking-wider">
                                Description
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-neutral-600 uppercase tracking-wider">
                                Tags
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-neutral-600 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-neutral-200">
                        {projects.map((project) => (
                            <tr key={project._id} className="hover:bg-neutral-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        {project.imageUrl && (
                                            <div className="flex-shrink-0 h-10 w-10">
                                                <img
                                                    className="h-10 w-10 rounded-full object-cover border-2 border-neutral-200"
                                                    src={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}${project.imageUrl}`}
                                                    alt={project.title}
                                                />
                                            </div>
                                        )}
                                        <div className={project.imageUrl ? 'ml-4' : ''}>
                                            <div className="text-sm font-medium text-neutral-800">
                                                {project.title}
                                            </div>
                                            <div className="text-sm text-neutral-600">
                                                {project.liveUrl && (
                                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700">
                                                        Live Demo
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-neutral-600 max-w-xs truncate">
                                        {project.description}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-wrap gap-1">
                                        {project.tags?.slice(0, 2).map((tag) => (
                                            <span
                                                key={tag}
                                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                        {project.tags?.length > 2 && (
                                            <span className="text-xs text-neutral-500">
                                                +{project.tags.length - 2} more
                                            </span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => onEdit(project)}
                                            className="text-primary-600 hover:text-primary-700 bg-primary-50 hover:bg-primary-100 px-3 py-1 rounded-md transition-colors"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => onDelete(project._id)}
                                            className="text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md transition-colors"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProjectTable;
