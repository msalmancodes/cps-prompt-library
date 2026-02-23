import React, { useState } from 'react';
import { Shield, Check, X, Trash2, UserPlus, Users, FileText, ArrowLeft, UserCheck, UserX, Search } from 'lucide-react';
import { useIsAdmin, useAdmins, useAdminPrompts, useAllProfiles, addAdminByEmail, removeAdmin, updatePromptStatus, deletePrompt, toggleUserActive } from '../lib/useAdmin';
import { useAuth } from '../lib/useAuth';

const AdminPanel = ({ setCurrentPage }) => {
    const { user, profile } = useAuth();
    const { isAdmin, loading: adminLoading } = useIsAdmin();
    const [activeTab, setActiveTab] = useState('prompts');

    if (adminLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
            </div>
        );
    }

    if (!user || !isAdmin) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h2 className="text-2xl font-light text-gray-900 mb-2">Access Denied</h2>
                    <p className="text-gray-600 mb-6">You don't have permission to access the admin panel.</p>
                    <button
                        onClick={() => setCurrentPage('home')}
                        className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                        Go Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setCurrentPage('home')}
                                className="text-gray-600 hover:text-gray-900"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                            <div className="flex items-center gap-2">
                                <Shield className="w-5 h-5 text-red-600" />
                                <span className="text-xl font-light text-gray-900">Admin Panel</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Tabs */}
                <div className="flex gap-4 mb-8">
                    <button
                        onClick={() => setActiveTab('prompts')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${activeTab === 'prompts'
                                ? 'bg-red-600 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <FileText className="w-4 h-4" />
                        Manage Prompts
                    </button>
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${activeTab === 'users'
                                ? 'bg-red-600 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <Users className="w-4 h-4" />
                        Manage Users
                    </button>
                </div>

                {activeTab === 'prompts' && <PromptsManager />}
                {activeTab === 'users' && <UsersManager currentProfile={profile} />}
            </div>
        </div>
    );
};

// Prompts Management Tab
const PromptsManager = () => {
    const { prompts, loading, error, refetch } = useAdminPrompts();
    const [filter, setFilter] = useState('pending');
    const [actionLoading, setActionLoading] = useState(null);

    const filteredPrompts = prompts.filter(p => {
        if (filter === 'all') return true;
        return p.status === filter;
    });

    const handleStatusChange = async (promptId, newStatus) => {
        setActionLoading(promptId);
        try {
            await updatePromptStatus(promptId, newStatus);
            await refetch();
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setActionLoading(null);
        }
    };

    const handleDelete = async (promptId) => {
        if (!window.confirm('Are you sure you want to delete this prompt?')) return;

        setActionLoading(promptId);
        try {
            await deletePrompt(promptId);
            await refetch();
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setActionLoading(null);
        }
    };

    if (loading) {
        return <div className="text-center py-8">Loading prompts...</div>;
    }

    if (error) {
        return <div className="text-center py-8 text-red-600">Error: {error}</div>;
    }

    const pendingCount = prompts.filter(p => p.status === 'pending').length;

    return (
        <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium text-gray-900">
                        Prompts ({prompts.length})
                        {pendingCount > 0 && (
                            <span className="ml-2 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                                {pendingCount} pending
                            </span>
                        )}
                    </h2>
                    <div className="flex gap-2">
                        {['pending', 'approved', 'rejected', 'all'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-3 py-1 text-sm rounded-lg capitalize ${filter === f
                                        ? 'bg-gray-900 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="divide-y">
                {filteredPrompts.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        No {filter !== 'all' ? filter : ''} prompts found
                    </div>
                ) : (
                    filteredPrompts.map(prompt => (
                        <div key={prompt.id} className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-medium text-gray-900">{prompt.title}</h3>
                                        <span className={`px-2 py-0.5 text-xs rounded-full ${prompt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                prompt.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                    'bg-red-100 text-red-800'
                                            }`}>
                                            {prompt.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-2">{prompt.description}</p>
                                    <div className="text-xs text-gray-500">
                                        By {prompt.profiles?.full_name || prompt.profiles?.email || 'Unknown'} • {new Date(prompt.created_at).toLocaleDateString()}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 ml-4">
                                    {prompt.status !== 'approved' && (
                                        <button
                                            onClick={() => handleStatusChange(prompt.id, 'approved')}
                                            disabled={actionLoading === prompt.id}
                                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg disabled:opacity-50"
                                            title="Approve"
                                        >
                                            <Check className="w-5 h-5" />
                                        </button>
                                    )}
                                    {prompt.status !== 'rejected' && (
                                        <button
                                            onClick={() => handleStatusChange(prompt.id, 'rejected')}
                                            disabled={actionLoading === prompt.id}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg disabled:opacity-50"
                                            title="Reject"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDelete(prompt.id)}
                                        disabled={actionLoading === prompt.id}
                                        className="p-2 text-gray-400 hover:bg-gray-100 hover:text-red-600 rounded-lg disabled:opacity-50"
                                        title="Delete"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <details className="mt-3">
                                <summary className="text-sm text-gray-500 cursor-pointer hover:text-gray-700">
                                    View prompt text
                                </summary>
                                <pre className="mt-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-700 whitespace-pre-wrap">
                                    {prompt.prompt_text}
                                </pre>
                            </details>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

// Users Management Tab (combines user list + admin management)
const UsersManager = ({ currentProfile }) => {
    const { profiles, loading: profilesLoading, error: profilesError, refetch: refetchProfiles } = useAllProfiles();
    const { admins, loading: adminsLoading, refetch: refetchAdmins } = useAdmins();
    const [searchQuery, setSearchQuery] = useState('');
    const [actionLoading, setActionLoading] = useState(null);
    const [showAddAdmin, setShowAddAdmin] = useState(false);
    const [newAdminEmail, setNewAdminEmail] = useState('');
    const [addError, setAddError] = useState('');

    const loading = profilesLoading || adminsLoading;

    // Debug logging — remove after fixing
    console.log('Admins data:', admins);
    console.log('Profiles data:', profiles);

    // Set of profile IDs that are admins
    const adminProfileIds = new Set(admins.map(a => a.profile_id));

    // Filter profiles by search
    const filteredProfiles = profiles.filter(p => {
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        return (
            p.email.toLowerCase().includes(q) ||
            (p.full_name && p.full_name.toLowerCase().includes(q))
        );
    });

    const handleToggleActive = async (profileId, currentStatus) => {
        setActionLoading(profileId);
        try {
            await toggleUserActive(profileId, !currentStatus);
            await refetchProfiles();
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setActionLoading(null);
        }
    };

    const handleAddAdmin = async (e) => {
        e.preventDefault();
        setAddError('');
        setActionLoading('add-admin');
        try {
            await addAdminByEmail(newAdminEmail);
            setNewAdminEmail('');
            setShowAddAdmin(false);
            await refetchAdmins();
            await refetchProfiles();
        } catch (err) {
            setAddError(err.message);
        } finally {
            setActionLoading(null);
        }
    };

    const handleRemoveAdmin = async (adminId, email) => {
        if (!window.confirm(`Remove ${email} as admin?`)) return;
        setActionLoading(adminId);
        try {
            await removeAdmin(adminId);
            await refetchAdmins();
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setActionLoading(null);
        }
    };

    // Find admin record for a given profile
    const getAdminRecord = (profileId) => admins.find(a => a.profile_id === profileId);

    if (loading) {
        return <div className="text-center py-8">Loading users...</div>;
    }

    if (profilesError) {
        return <div className="text-center py-8 text-red-600">Error: {profilesError}</div>;
    }

    return (
        <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-medium text-gray-900">
                        Users ({profiles.length})
                    </h2>
                    <button
                        onClick={() => setShowAddAdmin(!showAddAdmin)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                        <UserPlus className="w-4 h-4" />
                        Add Admin
                    </button>
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                </div>
            </div>

            {/* Add Admin Form */}
            {showAddAdmin && (
                <div className="p-6 bg-gray-50 border-b">
                    <form onSubmit={handleAddAdmin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                User Email
                            </label>
                            <input
                                type="email"
                                value={newAdminEmail}
                                onChange={(e) => setNewAdminEmail(e.target.value)}
                                placeholder="user@example.com"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                                required
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                The user must already have an account.
                            </p>
                        </div>
                        {addError && (
                            <p className="text-red-600 text-sm">{addError}</p>
                        )}
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={actionLoading === 'add-admin'}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                            >
                                {actionLoading === 'add-admin' ? 'Adding...' : 'Add Admin'}
                            </button>
                            <button
                                type="button"
                                onClick={() => { setShowAddAdmin(false); setAddError(''); }}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* User List */}
            <div className="divide-y">
                {filteredProfiles.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        No users found
                    </div>
                ) : (
                    filteredProfiles.map(p => {
                        const isCurrentUser = currentProfile && p.id === currentProfile.id;
                        const isAdminUser = adminProfileIds.has(p.id);
                        const adminRecord = getAdminRecord(p.id);

                        return (
                            <div key={p.id} className="p-6 flex items-center justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-gray-900">
                                            {p.full_name || 'No name'}
                                        </span>
                                        {isAdminUser && (
                                            <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded-full">
                                                Admin
                                            </span>
                                        )}
                                        {!p.is_active && (
                                            <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
                                                Disabled
                                            </span>
                                        )}
                                        {isCurrentUser && (
                                            <span className="text-xs text-red-600">(You)</span>
                                        )}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        {p.email} • {p.role} • Joined {new Date(p.created_at).toLocaleDateString()}
                                    </div>
                                </div>

                                {!isCurrentUser && (
                                    <div className="flex items-center gap-2">
                                        {/* Toggle admin */}
                                        {isAdminUser ? (
                                            <button
                                                onClick={() => handleRemoveAdmin(adminRecord.id, p.email)}
                                                disabled={actionLoading === adminRecord.id}
                                                className="px-3 py-1.5 text-xs border border-red-200 text-red-600 rounded-lg hover:bg-red-50 disabled:opacity-50"
                                                title="Remove admin role"
                                            >
                                                Remove Admin
                                            </button>
                                        ) : (
                                            <button
                                                onClick={async () => {
                                                    setActionLoading(p.id + '-promote');
                                                    try {
                                                        await addAdminByEmail(p.email);
                                                        await refetchAdmins();
                                                    } catch (err) {
                                                        alert('Error: ' + err.message);
                                                    } finally {
                                                        setActionLoading(null);
                                                    }
                                                }}
                                                disabled={actionLoading === p.id + '-promote'}
                                                className="px-3 py-1.5 text-xs border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                                                title="Make admin"
                                            >
                                                Make Admin
                                            </button>
                                        )}

                                        {/* Toggle active */}
                                        <button
                                            onClick={() => handleToggleActive(p.id, p.is_active)}
                                            disabled={actionLoading === p.id}
                                            className={`p-2 rounded-lg disabled:opacity-50 ${p.is_active
                                                    ? 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                                                    : 'text-green-600 hover:bg-green-50'
                                                }`}
                                            title={p.is_active ? 'Disable user' : 'Enable user'}
                                        >
                                            {p.is_active ? <UserX className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default AdminPanel;