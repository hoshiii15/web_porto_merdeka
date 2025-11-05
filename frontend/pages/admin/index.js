import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import withAuth from '../../components/withAuth';
import ProjectTable from '../../components/admin/ProjectTable';
import ProjectForm from '../../components/admin/ProjectForm';
import { getProjects, getSocialLinks, createSocialLink, deleteSocialLink, getProfile, updateProfile } from '../../utils/api';

function AdminDashboard() {
    const [projects, setProjects] = useState([]);
    const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [socialLinks, setSocialLinks] = useState([]);
    const [newSocialLink, setNewSocialLink] = useState({ name: '', url: '' });
    const [profile, setProfile] = useState({
        name: '',
        title: '',
        description: '',
        bio: '',
        email: '',
        phone: '',
        location: ''
    });
    const [isProfileFormOpen, setIsProfileFormOpen] = useState(false);
    const [skills, setSkills] = useState([]);
    const [isSkillFormOpen, setIsSkillFormOpen] = useState(false);
    const [editingSkill, setEditingSkill] = useState(null);
    const [newSkill, setNewSkill] = useState({
        name: '',
        description: '',
        link: ''
    });
    const [statistics, setStatistics] = useState({
        items: []
    });
    const [isStatisticsFormOpen, setIsStatisticsFormOpen] = useState(false);
    const [editingStatItem, setEditingStatItem] = useState(null);
    const [newStatItem, setNewStatItem] = useState({
        label: '',
        value: '',
        color: 'primary'
    });
    const router = useRouter();
    const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    // Auto-detect social platform and return appropriate SVG icon
    const getSocialIcon = (name) => {
        const lowercaseName = name.toLowerCase();

        if (lowercaseName.includes('instagram')) {
            return (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.986 11.988 11.986s11.987-5.368 11.987-11.986C24.014 5.367 18.635.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.5 13.559 3.5 12.058s.698-2.837 1.626-3.633c.875-.807 2.026-1.297 3.323-1.297s2.449.49 3.324 1.297c.928.796 1.626 2.132 1.626 3.633s-.698 2.837-1.626 3.633c-.875.807-2.027 1.297-3.324 1.297zm7.108 0c-1.297 0-2.449-.49-3.324-1.297-.928-.796-1.626-2.132-1.626-3.633s.698-2.837 1.626-3.633c.875-.807 2.027-1.297 3.324-1.297s2.448.49 3.323 1.297c.928.796 1.626 2.132 1.626 3.633s-.698 2.837-1.626 3.633c-.875.807-2.026 1.297-3.323 1.297z" />
                </svg>
            );
        }

        if (lowercaseName.includes('github')) {
            return (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
            );
        }

        if (lowercaseName.includes('linkedin')) {
            return (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            );
        }

        if (lowercaseName.includes('twitter') || lowercaseName.includes('x')) {
            return (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
            );
        }

        if (lowercaseName.includes('facebook')) {
            return (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            );
        }

        if (lowercaseName.includes('youtube')) {
            return (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
            );
        }

        // Default link icon
        return (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
        );
    };

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [projectsRes, socialRes, profileRes, skillsRes, statisticsRes] = await Promise.all([
                getProjects(),
                getSocialLinks(),
                getProfile(),
                fetch(`${api}/api/skills`),
                fetch(`${api}/api/statistics`)
            ]);

            setProjects(projectsRes.data);
            setSocialLinks(socialRes.data || []);
            if (profileRes.data) {
                setProfile(profileRes.data);
            }

            if (skillsRes.ok) {
                const skillsData = await skillsRes.json();
                setSkills(skillsData);
            }

            if (statisticsRes.ok) {
                const statisticsData = await statisticsRes.json();
                setStatistics(statisticsData);
            }
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        router.push('/admin/login');
    };

    const handleAddSocialLink = async () => {
        if (!newSocialLink.name || !newSocialLink.url) return;

        try {
            const response = await createSocialLink(newSocialLink);
            setSocialLinks([...socialLinks, response.data]);
            setNewSocialLink({ name: '', url: '' });
        } catch (error) {
            console.error('Failed to add social link:', error);
        }
    };

    const handleDeleteSocialLink = async (id) => {
        try {
            await deleteSocialLink(id);
            setSocialLinks(socialLinks.filter(link => link._id !== id));
        } catch (error) {
            console.error('Failed to delete social link:', error);
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const response = await updateProfile(profile);
            setProfile(response.data);
            setIsProfileFormOpen(false);
            alert('Profile updated successfully!');
        } catch (error) {
            console.error('Failed to update profile:', error);
            alert('Failed to update profile');
        }
    };

    // Skills Management Functions
    const handleCreateSkill = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${api}/api/skills`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newSkill)
            });

            if (response.ok) {
                await fetchData();
                setNewSkill({ name: '', description: '', link: '' });
                setIsSkillFormOpen(false);
            } else {
                alert('Failed to create skill');
            }
        } catch (error) {
            console.error('Error creating skill:', error);
            alert('Error creating skill');
        }
    };

    const handleUpdateSkill = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${api}/api/skills/${editingSkill._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newSkill)
            });

            if (response.ok) {
                await fetchData();
                setEditingSkill(null);
                setNewSkill({ name: '', description: '', link: '' });
                setIsSkillFormOpen(false);
            } else {
                alert('Failed to update skill');
            }
        } catch (error) {
            console.error('Error updating skill:', error);
            alert('Error updating skill');
        }
    };

    const handleDeleteSkill = async (skillId) => {
        if (!confirm('Are you sure you want to delete this skill?')) return;

        try {
            const response = await fetch(`${api}/api/skills/${skillId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                await fetchData();
            } else {
                alert('Failed to delete skill');
            }
        } catch (error) {
            console.error('Error deleting skill:', error);
            alert('Error deleting skill');
        }
    };

    const openSkillForm = (skill = null) => {
        if (skill) {
            setEditingSkill(skill);
            setNewSkill({
                name: skill.name,
                description: skill.description || '',
                link: skill.link || ''
            });
        } else {
            setEditingSkill(null);
            setNewSkill({ name: '', description: '', link: '' });
        }
        setIsSkillFormOpen(true);
    };

    const closeSkillForm = () => {
        setIsSkillFormOpen(false);
        setEditingSkill(null);
        setNewSkill({ name: '', description: '', link: '' });
    };

    // Statistics functions
    const openStatItemForm = (item = null) => {
        if (item) {
            setEditingStatItem(item);
            setNewStatItem({
                label: item.label,
                value: item.value,
                color: item.color || 'primary'
            });
        } else {
            setEditingStatItem(null);
            setNewStatItem({ label: '', value: '', color: 'primary' });
        }
        setIsStatisticsFormOpen(true);
    };

    const closeStatItemForm = () => {
        setIsStatisticsFormOpen(false);
        setEditingStatItem(null);
        setNewStatItem({ label: '', value: '', color: 'primary' });
    };

    const handleCreateStatItem = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${api}/api/statistics/item`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newStatItem),
            });

            if (response.ok) {
                const updatedStatistics = await response.json();
                setStatistics(updatedStatistics);
                closeStatItemForm();
                alert('Statistic added successfully!');
            } else {
                alert('Failed to add statistic');
            }
        } catch (error) {
            console.error('Error adding statistic:', error);
            alert('Error adding statistic');
        }
    };

    const handleUpdateStatItem = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${api}/api/statistics/item/${editingStatItem._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newStatItem),
            });

            if (response.ok) {
                const updatedStatistics = await response.json();
                setStatistics(updatedStatistics);
                closeStatItemForm();
                alert('Statistic updated successfully!');
            } else {
                alert('Failed to update statistic');
            }
        } catch (error) {
            console.error('Error updating statistic:', error);
            alert('Error updating statistic');
        }
    };

    const handleDeleteStatItem = async (id) => {
        if (!confirm('Are you sure you want to delete this statistic?')) return;

        try {
            const response = await fetch(`${api}/api/statistics/item/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                const updatedStatistics = await response.json();
                setStatistics(updatedStatistics);
                alert('Statistic deleted successfully!');
            } else {
                alert('Failed to delete statistic');
            }
        } catch (error) {
            console.error('Error deleting statistic:', error);
            alert('Error deleting statistic');
        }
    };

    const handleCreateProject = async (formData) => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`${api}/api/projects`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            if (res.ok) {
                await fetchData();
                setIsProjectFormOpen(false);
            } else {
                alert('Failed to create project');
            }
        } catch (error) {
            console.error('Error creating project:', error);
            alert('Error creating project');
        }
    };

    const handleUpdateProject = async (formData) => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`${api}/api/projects/${editingProject._id}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            if (res.ok) {
                await fetchData();
                setIsProjectFormOpen(false);
                setEditingProject(null);
            } else {
                alert('Failed to update project');
            }
        } catch (error) {
            console.error('Error updating project:', error);
            alert('Error updating project');
        }
    };

    const handleDeleteProject = async (projectId) => {
        if (!confirm('Are you sure you want to delete this project?')) return;

        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`${api}/api/projects/${projectId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                await fetchData();
            } else {
                alert('Failed to delete project');
            }
        } catch (error) {
            console.error('Error deleting project:', error);
            alert('Error deleting project');
        }
    };

    const handleEditProject = (project) => {
        setEditingProject(project);
        setIsProjectFormOpen(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-neutral-100">
            {/* Enhanced Header */}
            <header className="bg-white/80 backdrop-blur-xl border-b border-neutral-200 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-700 to-accent-600 bg-clip-text text-transparent">
                                    Admin Dashboard
                                </h1>
                                <p className="text-neutral-600 text-sm font-medium">Manage your portfolio content</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <a
                                href="/"
                                target="_blank"
                                className="inline-flex items-center space-x-2 text-neutral-700 hover:text-primary-700 bg-neutral-100 hover:bg-neutral-200 px-4 py-2.5 rounded-xl transition-all duration-300 transform hover:scale-105 font-medium border border-neutral-200"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                <span>View Site</span>
                            </a>
                            <button
                                onClick={handleLogout}
                                className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-4 py-2.5 rounded-xl transition-all duration-300 transform hover:scale-105 font-medium shadow-lg shadow-red-500/30"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Profile Information */}
                    <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 border-2 border-neutral-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <h2 className="text-xl font-bold text-primary-800">Profile Information</h2>
                            </div>
                            <button
                                onClick={() => setIsProfileFormOpen(true)}
                                className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 font-medium shadow-lg shadow-primary-500/30"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                <span>Edit Profile</span>
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-neutral-600 text-sm font-semibold">Name</label>
                                <p className="text-neutral-800 font-medium">{profile.name || 'Not set'}</p>
                            </div>
                            <div>
                                <label className="text-neutral-600 text-sm font-semibold">Bio (Homepage Description)</label>
                                <p className="text-neutral-800 font-medium">{profile.bio || 'Not set'}</p>
                            </div>
                            <div>
                                <label className="text-neutral-600 text-sm font-semibold">Email</label>
                                <p className="text-neutral-800 font-medium">{profile.email || 'Not set'}</p>
                            </div>
                            <div>
                                <label className="text-neutral-600 text-sm font-semibold">Location</label>
                                <p className="text-neutral-800 font-medium">{profile.location || 'Not set'}</p>
                            </div>
                            <div>
                                <label className="text-neutral-600 text-sm font-semibold">Description (About Page)</label>
                                <p className="text-neutral-800 font-medium line-clamp-3">{profile.description || 'Not set'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Social Media Management */}
                    <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 border-2 border-neutral-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-accent-600 to-accent-700 rounded-xl flex items-center justify-center shadow-lg">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-bold text-primary-800">Social Media Links</h2>
                        </div>

                        {/* Add New Social Link */}
                        <div className="space-y-4 mb-6">
                            <div>
                                <label htmlFor="socialName" className="block text-sm font-semibold text-neutral-700 mb-2">
                                    Platform Name
                                </label>
                                <input
                                    type="text"
                                    id="socialName"
                                    value={newSocialLink.name}
                                    onChange={(e) => setNewSocialLink(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-all duration-300"
                                    placeholder="e.g., Instagram, Twitter, GitHub"
                                />
                            </div>
                            <div>
                                <label htmlFor="socialUrl" className="block text-sm font-semibold text-neutral-700 mb-2">
                                    URL
                                </label>
                                <input
                                    type="url"
                                    id="socialUrl"
                                    value={newSocialLink.url}
                                    onChange={(e) => setNewSocialLink(prev => ({ ...prev, url: e.target.value }))}
                                    className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-all duration-300"
                                    placeholder="https://example.com"
                                />
                            </div>
                            <button
                                onClick={handleAddSocialLink}
                                className="w-full bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-700 hover:to-accent-800 text-white px-4 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg shadow-accent-500/30"
                            >
                                Add Social Link
                            </button>
                        </div>

                        {/* Current Links */}
                        <div>
                            <h3 className="text-neutral-700 font-semibold mb-4">Current Links</h3>
                            <div className="space-y-3">
                                {socialLinks.map((link) => (
                                    <div
                                        key={link._id}
                                        className="flex items-center justify-between p-3 bg-neutral-50 rounded-xl border-2 border-neutral-200 hover:border-accent-300 transition-all duration-300"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <div className="text-neutral-600">
                                                {getSocialIcon(link.name)}
                                            </div>
                                            <div>
                                                <p className="text-neutral-800 font-semibold">{link.name}</p>
                                                <p className="text-neutral-600 text-sm truncate max-w-48">{link.url}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteSocialLink(link._id)}
                                            className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all duration-300"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                ))}
                                {socialLinks.length === 0 && (
                                    <p className="text-neutral-500 text-center py-8">No social links added yet.</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Skills & Expertise Management */}
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-neutral-200 hover:border-primary-300 hover:shadow-xl transition-all duration-300">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-bold text-neutral-800">Skills & Expertise</h2>
                            <button
                                onClick={() => openSkillForm()}
                                className="ml-auto inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white px-4 py-2 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-primary-500/30"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                <span>Add Skill</span>
                            </button>
                        </div>

                        <div className="space-y-4">
                            {skills.map((skill) => (
                                <div key={skill._id} className="bg-neutral-50 rounded-xl p-4 border border-neutral-200 hover:border-primary-300 hover:shadow-md transition-all duration-300">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1">
                                            <h3 className="font-bold text-neutral-800 mb-1">{skill.name}</h3>
                                            <p className="text-sm text-neutral-600 leading-relaxed">
                                                {skill.description || 'No description provided'}
                                            </p>
                                        </div>
                                        <div className="flex space-x-2 ml-4">
                                            <button
                                                onClick={() => openSkillForm(skill)}
                                                className="text-primary-600 hover:text-primary-700 hover:bg-primary-50 p-1.5 rounded-lg transition-colors"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => handleDeleteSkill(skill._id)}
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-lg transition-colors"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {skills.length === 0 && (
                                <p className="text-neutral-500 text-center py-8">No skills added yet.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Statistics Management */}
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-neutral-200 hover:border-accent-300 hover:shadow-xl transition-all duration-300">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-accent-600 to-accent-700 rounded-xl flex items-center justify-center shadow-lg shadow-accent-500/30">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-bold text-neutral-800">Portfolio Statistics</h2>
                        </div>
                        <button
                            onClick={() => openStatItemForm()}
                            className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-500 hover:to-accent-600 text-white px-4 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-accent-500/30"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            <span>Add Statistic</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                        {statistics.items && statistics.items.length > 0 ? (
                            statistics.items.sort((a, b) => a.order - b.order).map((item) => {
                                const colorMap = {
                                    'primary': 'text-primary-600',
                                    'accent': 'text-accent-600',
                                    'blue': 'text-blue-600',
                                    'green': 'text-green-600',
                                    'purple': 'text-purple-600',
                                    'red': 'text-red-600',
                                    'orange': 'text-orange-600',
                                    'pink': 'text-pink-600'
                                };
                                const colorClass = colorMap[item.color] || 'text-primary-600';

                                return (
                                    <div key={item._id} className="bg-neutral-50 rounded-xl p-4 border border-neutral-200 hover:border-accent-300 hover:shadow-md transition-all duration-300 relative">
                                        <div className={`text-2xl font-bold ${colorClass} mb-1`}>{item.value}</div>
                                        <div className="text-neutral-600 text-sm mb-2">{item.label}</div>
                                        <div className="absolute top-2 right-2 flex space-x-1">
                                            <button
                                                onClick={() => openStatItemForm(item)}
                                                className="p-1.5 bg-white rounded-lg shadow-md hover:bg-primary-50 text-primary-600 transition-colors"
                                                title="Edit"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => handleDeleteStatItem(item._id)}
                                                className="p-1.5 bg-white rounded-lg shadow-md hover:bg-red-50 text-red-600 transition-colors"
                                                title="Delete"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="col-span-full text-center py-8 text-neutral-500">
                                No statistics added yet. Click "Add Statistic" to create one.
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 mt-8">
                    {/* Projects Section */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-neutral-200 hover:border-primary-300 hover:shadow-xl transition-all duration-300">
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                        </svg>
                                    </div>
                                    <h2 className="text-xl font-semibold text-neutral-800">Projects Management</h2>
                                </div>
                                <button
                                    onClick={() => {
                                        setEditingProject(null);
                                        setIsProjectFormOpen(true);
                                    }}
                                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white px-4 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                    <span>Add New Project</span>
                                </button>
                            </div>

                            <ProjectTable
                                projects={projects}
                                onEdit={handleEditProject}
                                onDelete={handleDeleteProject}
                                isLoading={isLoading}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Profile Form Modal */}
            {isProfileFormOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-neutral-800">Edit Profile</h3>
                            <button
                                onClick={() => setIsProfileFormOpen(false)}
                                className="text-neutral-400 hover:text-neutral-600 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleUpdateProfile} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Name</label>
                                <input
                                    type="text"
                                    value={profile.name}
                                    onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                    placeholder="Your full name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Bio (Homepage Description)</label>
                                <textarea
                                    value={profile.bio}
                                    onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                                    rows={3}
                                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all"
                                    placeholder="A brief and catchy description for your homepage..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Email</label>
                                <input
                                    type="email"
                                    value={profile.email}
                                    onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Phone</label>
                                <input
                                    type="tel"
                                    value={profile.phone}
                                    onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                    placeholder="+1 (555) 123-4567"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Location</label>
                                <input
                                    type="text"
                                    value={profile.location}
                                    onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                    placeholder="City, Country"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Description (About Page)</label>
                                <textarea
                                    value={profile.description}
                                    onChange={(e) => setProfile(prev => ({ ...prev, description: e.target.value }))}
                                    rows={4}
                                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all"
                                    placeholder="Detailed information about your skills and experience..."
                                />
                            </div>

                            <div className="flex space-x-4 pt-4">
                                <button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-primary-500/30"
                                >
                                    Save Changes
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsProfileFormOpen(false)}
                                    className="flex-1 bg-neutral-500 hover:bg-neutral-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Skills Form Modal */}
            {isSkillFormOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border border-neutral-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-neutral-800">
                                {editingSkill ? 'Edit Skill' : 'Add New Skill'}
                            </h3>
                            <button
                                onClick={closeSkillForm}
                                className="text-neutral-400 hover:text-neutral-600 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={editingSkill ? handleUpdateSkill : handleCreateSkill} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Skill Name</label>
                                <input
                                    type="text"
                                    value={newSkill.name}
                                    onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                    placeholder="e.g., Frontend Development"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Description</label>
                                <textarea
                                    value={newSkill.description}
                                    onChange={(e) => setNewSkill(prev => ({ ...prev, description: e.target.value }))}
                                    rows={3}
                                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all"
                                    placeholder="Describe your expertise in this skill..."
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">
                                    Link <span className="text-neutral-500 text-xs">(Optional)</span>
                                </label>
                                <input
                                    type="url"
                                    value={newSkill.link}
                                    onChange={(e) => setNewSkill(prev => ({ ...prev, link: e.target.value }))}
                                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                    placeholder="https://example.com/learn-more"
                                />
                                <p className="text-xs text-neutral-500 mt-1">This will create a clickable button on the client side</p>
                            </div>

                            <div className="flex space-x-4 pt-4">
                                <button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-primary-500/30"
                                >
                                    {editingSkill ? 'Update Skill' : 'Add Skill'}
                                </button>
                                <button
                                    type="button"
                                    onClick={closeSkillForm}
                                    className="flex-1 bg-neutral-500 hover:bg-neutral-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Statistics Form Modal */}
            {isStatisticsFormOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md border border-neutral-200 shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-neutral-800">
                                {editingStatItem ? 'Edit Statistic' : 'Add New Statistic'}
                            </h3>
                            <button
                                onClick={closeStatItemForm}
                                className="text-neutral-400 hover:text-neutral-600 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={editingStatItem ? handleUpdateStatItem : handleCreateStatItem} className="space-y-4">
                            <div>
                                <label className="block text-neutral-700 text-sm font-medium mb-2">
                                    Label *
                                </label>
                                <input
                                    type="text"
                                    value={newStatItem.label}
                                    onChange={(e) => setNewStatItem({ ...newStatItem, label: e.target.value })}
                                    className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all duration-300"
                                    placeholder="e.g., Years Experience, Success Rate"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-neutral-700 text-sm font-medium mb-2">
                                    Value *
                                </label>
                                <input
                                    type="text"
                                    value={newStatItem.value}
                                    onChange={(e) => setNewStatItem({ ...newStatItem, value: e.target.value })}
                                    className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 placeholder-neutral-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all duration-300"
                                    placeholder="e.g., 5+, 100%, 24/7"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-neutral-700 text-sm font-medium mb-2">
                                    Color
                                </label>
                                <select
                                    value={newStatItem.color}
                                    onChange={(e) => setNewStatItem({ ...newStatItem, color: e.target.value })}
                                    className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl text-neutral-800 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all duration-300"
                                >
                                    <option value="primary">Primary (Sage Green)</option>
                                    <option value="accent">Accent (Gold)</option>
                                    <option value="blue">Blue</option>
                                    <option value="green">Green</option>
                                    <option value="purple">Purple</option>
                                    <option value="red">Red</option>
                                    <option value="orange">Orange</option>
                                    <option value="pink">Pink</option>
                                </select>
                            </div>
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-500 hover:to-accent-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-accent-500/30"
                                >
                                    {editingStatItem ? 'Update Statistic' : 'Add Statistic'}
                                </button>
                                <button
                                    type="button"
                                    onClick={closeStatItemForm}
                                    className="flex-1 bg-neutral-500 hover:bg-neutral-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Project Form Modal */}
            <ProjectForm
                project={editingProject}
                isOpen={isProjectFormOpen}
                onSubmit={editingProject ? handleUpdateProject : handleCreateProject}
                onCancel={() => {
                    setIsProjectFormOpen(false);
                    setEditingProject(null);
                }}
            />
        </div>
    );
}

export default withAuth(AdminDashboard);
