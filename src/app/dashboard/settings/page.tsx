'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useTheme } from 'next-themes';
import {
    Settings,
    User,
    Lock,
    Bell,
    Globe,
    Moon,
    Sun,
    Save,
    Loader2,
    CheckCircle,
    Shield,
} from 'lucide-react';

export default function SettingsPage() {
    const { user, updateUser } = useAuthStore();
    const { theme, setTheme } = useTheme();
    const [loading, setLoading] = useState(false);
    const [saved, setSaved] = useState(false);
    const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'preferences'>('profile');

    const [formData, setFormData] = useState({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        phoneNumber: user?.phoneNumber || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        language: 'fr',
        emailNotifications: true,
    });

    const handleSave = async () => {
        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setLoading(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const tabs = [
        { id: 'profile', label: 'Profil', icon: User },
        { id: 'security', label: 'Sécurité', icon: Lock },
        { id: 'preferences', label: 'Préférences', icon: Settings },
    ];

    return (
        <div>
            {/* Page header */}
            <div className="page-header">
                <h1 className="page-title">Paramètres</h1>
                <p className="page-subtitle">Gérez vos préférences et informations personnelles</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <div className="glass-card p-4">
                        <div className="space-y-1">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === tab.id
                                            ? 'bg-primary-500/20 text-white'
                                            : 'text-dark-400 hover:text-white hover:bg-dark-700/50'
                                        }`}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* User info */}
                    <div className="glass-card p-6 mt-4 text-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold text-white">
                                {user?.firstName?.charAt(0)}
                                {user?.lastName?.charAt(0)}
                            </span>
                        </div>
                        <p className="text-lg font-semibold text-white">{user?.fullName}</p>
                        <p className="text-sm text-dark-400">{user?.email}</p>
                        <span className="badge-info mt-3 capitalize">
                            {user?.role?.toLowerCase().replace('_', ' ')}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-3">
                    <div className="glass-card p-6">
                        {/* Profile tab */}
                        {activeTab === 'profile' && (
                            <div>
                                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                                    <User className="w-5 h-5 text-primary-400" />
                                    Informations personnelles
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-dark-300 mb-2">
                                            Prénom
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.firstName}
                                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                            className="input-primary"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-dark-300 mb-2">
                                            Nom
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.lastName}
                                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                            className="input-primary"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-dark-300 mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            value={user?.email || ''}
                                            disabled
                                            className="input-primary opacity-50 cursor-not-allowed"
                                        />
                                        <p className="text-xs text-dark-500 mt-1">
                                            L'email ne peut pas être modifié.
                                        </p>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-dark-300 mb-2">
                                            Téléphone
                                        </label>
                                        <input
                                            type="tel"
                                            value={formData.phoneNumber}
                                            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                                            className="input-primary"
                                            placeholder="6XXXXXXXX"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Security tab */}
                        {activeTab === 'security' && (
                            <div>
                                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                                    <Lock className="w-5 h-5 text-primary-400" />
                                    Sécurité
                                </h2>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-dark-300 mb-2">
                                            Mot de passe actuel
                                        </label>
                                        <input
                                            type="password"
                                            value={formData.currentPassword}
                                            onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                                            className="input-primary"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-dark-300 mb-2">
                                            Nouveau mot de passe
                                        </label>
                                        <input
                                            type="password"
                                            value={formData.newPassword}
                                            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                            className="input-primary"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-dark-300 mb-2">
                                            Confirmer le mot de passe
                                        </label>
                                        <input
                                            type="password"
                                            value={formData.confirmPassword}
                                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                            className="input-primary"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>

                                {/* Security status */}
                                <div className="mt-8 p-4 rounded-xl bg-dark-800/50">
                                    <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                                        <Shield className="w-4 h-4 text-success-400" />
                                        Statut du compte
                                    </h3>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center justify-between">
                                            <span className="text-dark-400">Email vérifié</span>
                                            <CheckCircle className="w-4 h-4 text-success-400" />
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-dark-400">Compte actif</span>
                                            <CheckCircle className="w-4 h-4 text-success-400" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Preferences tab */}
                        {activeTab === 'preferences' && (
                            <div>
                                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                                    <Settings className="w-5 h-5 text-primary-400" />
                                    Préférences
                                </h2>

                                <div className="space-y-6">
                                    {/* Theme */}
                                    <div className="flex items-center justify-between p-4 rounded-xl bg-dark-800/50">
                                        <div className="flex items-center gap-3">
                                            {theme === 'dark' ? (
                                                <Moon className="w-5 h-5 text-primary-400" />
                                            ) : (
                                                <Sun className="w-5 h-5 text-accent-400" />
                                            )}
                                            <div>
                                                <p className="text-white font-medium">Thème</p>
                                                <p className="text-sm text-dark-400">
                                                    {theme === 'dark' ? 'Mode sombre' : 'Mode clair'}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                            className="px-4 py-2 rounded-xl bg-dark-700 text-white hover:bg-dark-600 transition-colors"
                                        >
                                            Changer
                                        </button>
                                    </div>

                                    {/* Language */}
                                    <div className="flex items-center justify-between p-4 rounded-xl bg-dark-800/50">
                                        <div className="flex items-center gap-3">
                                            <Globe className="w-5 h-5 text-primary-400" />
                                            <div>
                                                <p className="text-white font-medium">Langue</p>
                                                <p className="text-sm text-dark-400">Français</p>
                                            </div>
                                        </div>
                                        <select
                                            value={formData.language}
                                            onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                                            className="px-4 py-2 rounded-xl bg-dark-700 text-white border-none focus:ring-2 focus:ring-primary-500"
                                        >
                                            <option value="fr">Français</option>
                                            <option value="en">English</option>
                                        </select>
                                    </div>

                                    {/* Notifications */}
                                    <div className="flex items-center justify-between p-4 rounded-xl bg-dark-800/50">
                                        <div className="flex items-center gap-3">
                                            <Bell className="w-5 h-5 text-primary-400" />
                                            <div>
                                                <p className="text-white font-medium">Notifications email</p>
                                                <p className="text-sm text-dark-400">
                                                    Recevoir des notifications par email
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() =>
                                                setFormData({
                                                    ...formData,
                                                    emailNotifications: !formData.emailNotifications,
                                                })
                                            }
                                            className={`w-12 h-6 rounded-full transition-colors relative ${formData.emailNotifications ? 'bg-primary-500' : 'bg-dark-600'
                                                }`}
                                        >
                                            <span
                                                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${formData.emailNotifications ? 'left-7' : 'left-1'
                                                    }`}
                                            />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Save button */}
                        <div className="mt-8 pt-6 border-t border-dark-700/50 flex items-center justify-end gap-4">
                            {saved && (
                                <span className="text-success-400 flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4" />
                                    Enregistré !
                                </span>
                            )}
                            <button onClick={handleSave} disabled={loading} className="btn-primary">
                                {loading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                                        Enregistrement...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2" />
                                        Enregistrer
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
