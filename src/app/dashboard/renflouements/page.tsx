'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { formatMoney, formatDate } from '@/lib/utils';
import api, { ApiResponse } from '@/services/api';
import {
    RefreshCcw,
    AlertTriangle,
    CheckCircle,
    Clock,
    Loader2,
    TrendingDown,
    Calendar,
    User,
    CreditCard,
    Info,
} from 'lucide-react';

interface Renflouement {
    id: number;
    memberId: number;
    memberName: string;
    sourceExerciseYear: number;
    targetExerciseYear: number;
    totalAmount: number;
    paidAmount: number;
    remainingAmount: number;
    penaltyAmount: number;
    dueDate: string;
    isPaid: boolean;
    isOverdue: boolean;
    monthsOverdue: number;
    notes?: string;
    createdAt: string;
}

export default function RenflouementsPage() {
    const { user } = useAuthStore();
    const [renflouements, setRenflouements] = useState<Renflouement[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'pending' | 'overdue' | 'paid'>('all');

    const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

    useEffect(() => {
        fetchRenflouements();
    }, []);

    const fetchRenflouements = async () => {
        try {
            // Mock data for demonstration
            setRenflouements([
                {
                    id: 1,
                    memberId: 1,
                    memberName: 'Jean Dupont',
                    sourceExerciseYear: 2023,
                    targetExerciseYear: 2024,
                    totalAmount: 45000,
                    paidAmount: 45000,
                    remainingAmount: 0,
                    penaltyAmount: 0,
                    dueDate: '2024-01-31',
                    isPaid: true,
                    isOverdue: false,
                    monthsOverdue: 0,
                    createdAt: '2024-01-01',
                },
                {
                    id: 2,
                    memberId: 2,
                    memberName: 'Marie Kouam',
                    sourceExerciseYear: 2023,
                    targetExerciseYear: 2024,
                    totalAmount: 45000,
                    paidAmount: 25000,
                    remainingAmount: 20000,
                    penaltyAmount: 0,
                    dueDate: '2024-03-31',
                    isPaid: false,
                    isOverdue: false,
                    monthsOverdue: 0,
                    createdAt: '2024-01-01',
                },
                {
                    id: 3,
                    memberId: 3,
                    memberName: 'Pierre Ngono',
                    sourceExerciseYear: 2023,
                    targetExerciseYear: 2024,
                    totalAmount: 45000,
                    paidAmount: 0,
                    remainingAmount: 45900,
                    penaltyAmount: 900,
                    dueDate: '2024-01-31',
                    isPaid: false,
                    isOverdue: true,
                    monthsOverdue: 4,
                    notes: 'Pénalité de 2% appliquée',
                    createdAt: '2024-01-01',
                },
            ]);
        } catch (err) {
            console.error('Failed to fetch renflouements:', err);
        } finally {
            setLoading(false);
        }
    };

    const filteredRenflouements = renflouements.filter((r) => {
        switch (filter) {
            case 'pending':
                return !r.isPaid && !r.isOverdue;
            case 'overdue':
                return r.isOverdue;
            case 'paid':
                return r.isPaid;
            default:
                return true;
        }
    });

    const totalPending = renflouements
        .filter((r) => !r.isPaid)
        .reduce((sum, r) => sum + r.remainingAmount, 0);

    const totalOverdue = renflouements
        .filter((r) => r.isOverdue)
        .reduce((sum, r) => sum + r.remainingAmount, 0);

    const totalPenalties = renflouements
        .reduce((sum, r) => sum + r.penaltyAmount, 0);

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
                <h1 className="page-title">Renflouements</h1>
                <p className="page-subtitle">
                    Suivi des renflouements de fin d'exercice et des pénalités
                </p>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="stat-card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                            <RefreshCcw className="w-6 h-6 text-primary-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {renflouements.length}
                    </p>
                    <p className="text-dark-400">Total renflouements</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                            <Clock className="w-6 h-6 text-amber-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {formatMoney(totalPending)}
                    </p>
                    <p className="text-dark-400">En attente</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                            <AlertTriangle className="w-6 h-6 text-red-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {formatMoney(totalOverdue)}
                    </p>
                    <p className="text-dark-400">En retard</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                            <TrendingDown className="w-6 h-6 text-orange-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {formatMoney(totalPenalties)}
                    </p>
                    <p className="text-dark-400">Pénalités</p>
                </div>
            </div>

            {/* Info box */}
            <div className="glass-card p-4 mb-6 flex items-start gap-3 border-l-4 border-primary-500">
                <Info className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-dark-300">
                    <p className="font-medium text-white mb-1">Comment fonctionne le renflouement ?</p>
                    <p>À la clôture de chaque exercice, les pertes (emprunts non remboursés) sont réparties entre les membres. Une pénalité de 2% est appliquée tous les 3 mois de retard. Si un membre est en retard de plus de 6 mois, il peut être désactivé.</p>
                </div>
            </div>

            {/* Filter buttons */}
            <div className="glass-card p-4 mb-6">
                <div className="flex items-center gap-2 flex-wrap">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === 'all'
                                ? 'bg-primary-500 text-white'
                                : 'bg-dark-800/50 text-dark-300 hover:text-white'
                            }`}
                    >
                        Tous ({renflouements.length})
                    </button>
                    <button
                        onClick={() => setFilter('pending')}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === 'pending'
                                ? 'bg-amber-500 text-white'
                                : 'bg-dark-800/50 text-dark-300 hover:text-white'
                            }`}
                    >
                        En attente ({renflouements.filter(r => !r.isPaid && !r.isOverdue).length})
                    </button>
                    <button
                        onClick={() => setFilter('overdue')}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === 'overdue'
                                ? 'bg-red-500 text-white'
                                : 'bg-dark-800/50 text-dark-300 hover:text-white'
                            }`}
                    >
                        En retard ({renflouements.filter(r => r.isOverdue).length})
                    </button>
                    <button
                        onClick={() => setFilter('paid')}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === 'paid'
                                ? 'bg-success-500 text-white'
                                : 'bg-dark-800/50 text-dark-300 hover:text-white'
                            }`}
                    >
                        Payés ({renflouements.filter(r => r.isPaid).length})
                    </button>
                </div>
            </div>

            {/* Renflouements list */}
            <div className="glass-card p-6">
                <div className="space-y-4">
                    {filteredRenflouements.map((r) => (
                        <div
                            key={r.id}
                            className={`p-4 rounded-xl transition-colors ${r.isOverdue
                                    ? 'bg-red-500/10 border border-red-500/20'
                                    : r.isPaid
                                        ? 'bg-dark-800/30'
                                        : 'bg-dark-800/50'
                                }`}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${r.isPaid
                                            ? 'bg-success-500/20'
                                            : r.isOverdue
                                                ? 'bg-red-500/20'
                                                : 'bg-amber-500/20'
                                        }`}>
                                        {r.isPaid ? (
                                            <CheckCircle className="w-6 h-6 text-success-400" />
                                        ) : r.isOverdue ? (
                                            <AlertTriangle className="w-6 h-6 text-red-400" />
                                        ) : (
                                            <Clock className="w-6 h-6 text-amber-400" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-white font-semibold">{r.memberName}</p>
                                        <p className="text-sm text-dark-400">
                                            Exercice {r.sourceExerciseYear} → {r.targetExerciseYear}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    {r.isPaid ? (
                                        <span className="badge-success">
                                            <CheckCircle className="w-3 h-3 mr-1" />
                                            Payé
                                        </span>
                                    ) : r.isOverdue ? (
                                        <span className="badge-danger">
                                            <AlertTriangle className="w-3 h-3 mr-1" />
                                            {r.monthsOverdue} mois de retard
                                        </span>
                                    ) : (
                                        <span className="badge-warning">
                                            <Clock className="w-3 h-3 mr-1" />
                                            En attente
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Progress bar */}
                            {!r.isPaid && (
                                <div className="mb-4">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-dark-400">Progression</span>
                                        <span className="text-white font-medium">
                                            {((r.paidAmount / r.totalAmount) * 100).toFixed(0)}%
                                        </span>
                                    </div>
                                    <div className="h-3 bg-dark-700 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all ${r.isOverdue
                                                    ? 'bg-red-500'
                                                    : 'bg-gradient-to-r from-primary-500 to-success-500'
                                                }`}
                                            style={{ width: `${(r.paidAmount / r.totalAmount) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Details grid */}
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                                <div>
                                    <p className="text-dark-500">Montant initial</p>
                                    <p className="text-white font-medium">
                                        {formatMoney(r.totalAmount)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-dark-500">Payé</p>
                                    <p className="text-success-400 font-medium">
                                        {formatMoney(r.paidAmount)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-dark-500">Pénalités</p>
                                    <p className={`font-medium ${r.penaltyAmount > 0 ? 'text-red-400' : 'text-dark-500'}`}>
                                        {r.penaltyAmount > 0 ? `+${formatMoney(r.penaltyAmount)}` : '—'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-dark-500">Reste à payer</p>
                                    <p className={`font-bold ${r.remainingAmount > 0 ? 'text-amber-400' : 'text-success-400'}`}>
                                        {formatMoney(r.remainingAmount)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-dark-500">Échéance</p>
                                    <p className="text-dark-300">
                                        {formatDate(r.dueDate)}
                                    </p>
                                </div>
                            </div>

                            {/* Actions for admin */}
                            {isAdmin && !r.isPaid && (
                                <div className="mt-4 pt-4 border-t border-dark-700/30 flex justify-end">
                                    <button className="btn-primary py-2 text-sm flex items-center gap-2">
                                        <CreditCard className="w-4 h-4" />
                                        Enregistrer paiement
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}

                    {filteredRenflouements.length === 0 && (
                        <div className="text-center py-8 text-dark-400">
                            <RefreshCcw className="w-12 h-12 mx-auto mb-4 opacity-50" />
                            <p>Aucun renflouement trouvé</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
