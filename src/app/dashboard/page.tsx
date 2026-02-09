'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { dashboardService, DashboardStats } from '@/services/mutuelleService';
import {
    Users,
    PiggyBank,
    HandCoins,
    HeartHandshake,
    TrendingUp,
    TrendingDown,
    Calendar,
    AlertTriangle,
    CheckCircle,
    Loader2,
} from 'lucide-react';

function formatMoney(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XAF',
        minimumFractionDigits: 0,
    }).format(amount);
}

export default function DashboardPage() {
    const { user } = useAuthStore();
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await dashboardService.getStats();
                setStats(data);
            } catch (err) {
                setError('Erreur lors du chargement des statistiques');
            } finally {
                setLoading(false);
            }
        };

        if (isAdmin) {
            fetchStats();
        } else {
            setLoading(false);
        }
    }, [isAdmin]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
            </div>
        );
    }

    return (
        <div>
            {/* Page header */}
            <div className="page-header">
                <h1 className="page-title">
                    Bonjour, {user?.firstName} 👋
                </h1>
                <p className="page-subtitle">
                    Bienvenue sur votre tableau de bord Mutuelle Néhémie
                </p>
            </div>

            {/* Stats cards for Admin */}
            {isAdmin && stats && (
                <>
                    {/* Exercise info */}
                    <div className="glass-card p-6 mb-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center">
                                <Calendar className="w-6 h-6 text-primary-400" />
                            </div>
                            <div>
                                <p className="text-dark-400">Exercice en cours</p>
                                <p className="text-2xl font-bold text-white">
                                    {stats.currentExerciseYear || 'Aucun exercice actif'}
                                </p>
                            </div>
                            <div className="ml-auto text-right">
                                <p className="text-dark-400">Session</p>
                                <p className="text-xl font-semibold text-white">
                                    {stats.currentSessionNumber || 0} / 12
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Main stats grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Members */}
                        <div className="stat-card">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                                    <Users className="w-6 h-6 text-primary-400" />
                                </div>
                                <span className="badge-success">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    {stats.activeMembers} actifs
                                </span>
                            </div>
                            <p className="text-3xl font-bold text-white mb-1">
                                {stats.totalMembers}
                            </p>
                            <p className="text-dark-400">Membres total</p>
                            {stats.insolventMembers > 0 && (
                                <p className="mt-2 text-sm text-amber-400 flex items-center gap-1">
                                    <AlertTriangle className="w-4 h-4" />
                                    {stats.insolventMembers} insolvables
                                </p>
                            )}
                        </div>

                        {/* Savings */}
                        <div className="stat-card">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 rounded-xl bg-success-500/20 flex items-center justify-center">
                                    <PiggyBank className="w-6 h-6 text-success-400" />
                                </div>
                                <TrendingUp className="w-5 h-5 text-success-400" />
                            </div>
                            <p className="text-3xl font-bold text-white mb-1">
                                {formatMoney(stats.totalSavings)}
                            </p>
                            <p className="text-dark-400">Épargnes totales</p>
                        </div>

                        {/* Borrowings */}
                        <div className="stat-card">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center">
                                    <HandCoins className="w-6 h-6 text-accent-400" />
                                </div>
                                <TrendingDown className="w-5 h-5 text-accent-400" />
                            </div>
                            <p className="text-3xl font-bold text-white mb-1">
                                {formatMoney(stats.totalBorrowings)}
                            </p>
                            <p className="text-dark-400">Emprunts en cours</p>
                            <p className="mt-2 text-sm text-dark-500">
                                Remboursés: {formatMoney(stats.totalRefunds)}
                            </p>
                        </div>

                        {/* Social Fund */}
                        <div className="stat-card">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center">
                                    <HeartHandshake className="w-6 h-6 text-pink-400" />
                                </div>
                            </div>
                            <p className="text-3xl font-bold text-white mb-1">
                                {formatMoney(stats.availableSocialFund)}
                            </p>
                            <p className="text-dark-400">Fonds social disponible</p>
                            <p className="mt-2 text-sm text-dark-500">
                                Distribué: {formatMoney(stats.totalHelpsDistributed)}
                            </p>
                        </div>
                    </div>

                    {/* Secondary stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Renflouements */}
                        <div className="glass-card p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">
                                Renflouements
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-dark-400">En attente</span>
                                    <span className="text-white font-medium">
                                        {stats.pendingRenflouements}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-dark-400">Montant total</span>
                                    <span className="text-white font-medium">
                                        {formatMoney(stats.totalRenflouementAmount || 0)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Agapes */}
                        <div className="glass-card p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">
                                Agapes
                            </h3>
                            <p className="text-3xl font-bold text-white">
                                {formatMoney(stats.totalAgapes)}
                            </p>
                            <p className="text-dark-400 mt-2">Total de l'exercice</p>
                        </div>

                        {/* Quick actions */}
                        <div className="glass-card p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">
                                Actions rapides
                            </h3>
                            <div className="space-y-2">
                                <a
                                    href="/dashboard/members"
                                    className="block w-full text-left px-4 py-3 rounded-xl bg-dark-800/50 text-dark-300 hover:text-white hover:bg-dark-700/50 transition-colors"
                                >
                                    Gérer les membres →
                                </a>
                                <a
                                    href="/dashboard/exercises"
                                    className="block w-full text-left px-4 py-3 rounded-xl bg-dark-800/50 text-dark-300 hover:text-white hover:bg-dark-700/50 transition-colors"
                                >
                                    Voir les sessions →
                                </a>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Member view */}
            {!isAdmin && (
                <div className="glass-card p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-6">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-4">
                        Espace Membre
                    </h2>
                    <p className="text-dark-400 mb-8 max-w-md mx-auto">
                        Consultez vos épargnes, emprunts et l'historique de vos opérations
                        dans les sections correspondantes.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="/dashboard/savings" className="btn-primary">
                            Mes épargnes
                        </a>
                        <a href="/dashboard/borrowings" className="btn-secondary">
                            Mes emprunts
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
}
