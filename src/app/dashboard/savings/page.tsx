'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { memberService, Member } from '@/services/mutuelleService';
import { formatMoney, formatDate } from '@/lib/utils';
import {
    PiggyBank,
    TrendingUp,
    Calendar,
    Loader2,
    ArrowUpRight,
    ArrowDownRight,
    History,
} from 'lucide-react';

interface SavingRecord {
    id: number;
    sessionNumber: number;
    sessionDate: string;
    amount: number;
    notes?: string;
}

export default function SavingsPage() {
    const { user } = useAuthStore();
    const [member, setMember] = useState<Member | null>(null);
    const [loading, setLoading] = useState(true);
    const [savingsHistory, setSavingsHistory] = useState<SavingRecord[]>([]);

    const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

    useEffect(() => {
        if (user && !isAdmin) {
            fetchMemberData();
        } else {
            setLoading(false);
        }
    }, [user, isAdmin]);

    const fetchMemberData = async () => {
        try {
            if (user?.id) {
                const data = await memberService.getByUserId(user.id);
                setMember(data);
                // Mock savings history for now
                setSavingsHistory([
                    { id: 1, sessionNumber: 1, sessionDate: '2024-01-15', amount: 25000, notes: 'Session janvier' },
                    { id: 2, sessionNumber: 2, sessionDate: '2024-02-15', amount: 30000, notes: 'Session février' },
                    { id: 3, sessionNumber: 3, sessionDate: '2024-03-15', amount: 25000, notes: 'Session mars' },
                    { id: 4, sessionNumber: 4, sessionDate: '2024-04-15', amount: 50000, notes: 'Session avril' },
                ]);
            }
        } catch (err) {
            console.error('Failed to fetch member data:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
            </div>
        );
    }

    // Member view
    if (!isAdmin && member) {
        const totalSavings = member.totalSavings;
        const averagePerSession = savingsHistory.length > 0
            ? totalSavings / savingsHistory.length
            : 0;

        return (
            <div>
                {/* Page header */}
                <div className="page-header">
                    <h1 className="page-title">Mes Épargnes</h1>
                    <p className="page-subtitle">Suivez vos cotisations et votre épargne cumulée</p>
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="stat-card">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-xl bg-success-500/20 flex items-center justify-center">
                                <PiggyBank className="w-6 h-6 text-success-400" />
                            </div>
                            <TrendingUp className="w-5 h-5 text-success-400" />
                        </div>
                        <p className="text-3xl font-bold text-white mb-1">
                            {formatMoney(totalSavings)}
                        </p>
                        <p className="text-dark-400">Épargne totale</p>
                    </div>

                    <div className="stat-card">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                                <Calendar className="w-6 h-6 text-primary-400" />
                            </div>
                        </div>
                        <p className="text-3xl font-bold text-white mb-1">
                            {savingsHistory.length}
                        </p>
                        <p className="text-dark-400">Sessions participées</p>
                    </div>

                    <div className="stat-card">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-accent-400" />
                            </div>
                        </div>
                        <p className="text-3xl font-bold text-white mb-1">
                            {formatMoney(averagePerSession)}
                        </p>
                        <p className="text-dark-400">Moyenne par session</p>
                    </div>
                </div>

                {/* Borrowing capacity info */}
                <div className="glass-card p-6 mb-8">
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Capacité d'emprunt
                    </h3>
                    <div className="flex items-center gap-4">
                        <div className="flex-1">
                            <div className="h-4 bg-dark-700 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all"
                                    style={{ width: `${Math.min((totalSavings / 500000) * 100, 100)}%` }}
                                />
                            </div>
                            <div className="flex justify-between mt-2 text-sm">
                                <span className="text-dark-400">Épargne: {formatMoney(totalSavings)}</span>
                                <span className="text-dark-400">Max: {formatMoney(500000)}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-2xl font-bold text-primary-400">
                                {formatMoney(member.borrowingCapacity)}
                            </p>
                            <p className="text-sm text-dark-400">Peut emprunter</p>
                        </div>
                    </div>
                    <div className="mt-4 p-4 rounded-xl bg-dark-800/50 text-sm text-dark-300">
                        <p>💡 Votre capacité d'emprunt est calculée selon le palier correspondant à votre épargne cumulée.</p>
                    </div>
                </div>

                {/* Savings history */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <History className="w-5 h-5 text-primary-400" />
                        Historique des cotisations
                    </h3>
                    <div className="space-y-3">
                        {savingsHistory.map((saving, index) => (
                            <div
                                key={saving.id}
                                className="flex items-center justify-between p-4 rounded-xl bg-dark-800/50"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-success-500/20 flex items-center justify-center">
                                        <ArrowUpRight className="w-5 h-5 text-success-400" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">
                                            Session {saving.sessionNumber}
                                        </p>
                                        <p className="text-sm text-dark-400">
                                            {formatDate(saving.sessionDate)}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-success-400 font-bold">
                                        +{formatMoney(saving.amount)}
                                    </p>
                                    {saving.notes && (
                                        <p className="text-xs text-dark-500">{saving.notes}</p>
                                    )}
                                </div>
                            </div>
                        ))}

                        {savingsHistory.length === 0 && (
                            <div className="text-center py-8 text-dark-400">
                                <PiggyBank className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                <p>Aucune cotisation enregistrée</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    // Admin view - show all members savings
    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Gestion des Épargnes</h1>
                <p className="page-subtitle">Vue d'ensemble des cotisations des membres</p>
            </div>

            <div className="glass-card p-8 text-center">
                <PiggyBank className="w-16 h-16 mx-auto mb-4 text-dark-500" />
                <p className="text-dark-400 mb-4">
                    Accédez à la gestion des épargnes via les sessions
                </p>
                <a href="/dashboard/exercises" className="btn-primary inline-flex">
                    Voir les sessions
                </a>
            </div>
        </div>
    );
}
