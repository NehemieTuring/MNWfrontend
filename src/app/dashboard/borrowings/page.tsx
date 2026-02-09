'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { sessionService, Borrowing } from '@/services/mutuelleService';
import { formatMoney, formatDate } from '@/lib/utils';
import {
    HandCoins,
    TrendingDown,
    Clock,
    CheckCircle,
    AlertTriangle,
    Loader2,
    Calendar,
    ArrowDownRight,
    ArrowUpRight,
    Info,
} from 'lucide-react';

export default function BorrowingsPage() {
    const { user } = useAuthStore();
    const [borrowings, setBorrowings] = useState<Borrowing[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedBorrowing, setSelectedBorrowing] = useState<Borrowing | null>(null);

    const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

    useEffect(() => {
        fetchBorrowings();
    }, []);

    const fetchBorrowings = async () => {
        try {
            const data = await sessionService.getActiveBorrowings();
            setBorrowings(data);
        } catch (err) {
            console.error('Failed to fetch borrowings:', err);
        } finally {
            setLoading(false);
        }
    };

    const getProgressPercentage = (borrowing: Borrowing) => {
        if (borrowing.grossAmount === 0) return 0;
        return (borrowing.amountRepaid / borrowing.grossAmount) * 100;
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
            </div>
        );
    }

    const activeBorrowings = borrowings.filter(b => !b.isFullyRepaid);
    const completedBorrowings = borrowings.filter(b => b.isFullyRepaid);
    const totalOutstanding = activeBorrowings.reduce((sum, b) => sum + b.remainingAmount, 0);

    return (
        <div>
            {/* Page header */}
            <div className="page-header">
                <h1 className="page-title">
                    {isAdmin ? 'Gestion des Emprunts' : 'Mes Emprunts'}
                </h1>
                <p className="page-subtitle">
                    {isAdmin
                        ? 'Suivi des emprunts et remboursements de tous les membres'
                        : 'Consultez vos emprunts et l\'état de vos remboursements'}
                </p>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="stat-card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center">
                            <HandCoins className="w-6 h-6 text-accent-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {activeBorrowings.length}
                    </p>
                    <p className="text-dark-400">Emprunts actifs</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                            <TrendingDown className="w-6 h-6 text-red-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {formatMoney(totalOutstanding)}
                    </p>
                    <p className="text-dark-400">Restant à rembourser</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-success-500/20 flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-success-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {completedBorrowings.length}
                    </p>
                    <p className="text-dark-400">Emprunts soldés</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                            <Clock className="w-6 h-6 text-primary-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        10%
                    </p>
                    <p className="text-dark-400">Taux précompté</p>
                </div>
            </div>

            {/* Info box */}
            <div className="glass-card p-4 mb-6 flex items-start gap-3 border-l-4 border-primary-500">
                <Info className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-dark-300">
                    <p className="font-medium text-white mb-1">Comment fonctionne le précompte ?</p>
                    <p>Lorsque vous empruntez, 10% d'intérêt est déduit à l'avance. Par exemple, pour un emprunt de 100,000 XAF, vous recevez 90,000 XAF (montant net) et devez rembourser 100,000 XAF.</p>
                </div>
            </div>

            {/* Active borrowings */}
            {activeBorrowings.length > 0 && (
                <div className="glass-card p-6 mb-6">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-accent-400" />
                        Emprunts en cours
                    </h2>
                    <div className="space-y-4">
                        {activeBorrowings.map((borrowing) => (
                            <div
                                key={borrowing.id}
                                className="p-4 rounded-xl bg-dark-800/50 hover:bg-dark-700/50 transition-colors"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <p className="text-white font-semibold">
                                            {borrowing.memberName}
                                        </p>
                                        <p className="text-sm text-dark-400">
                                            Emprunt du {formatDate(borrowing.createdAt)}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        {borrowing.sessionsElapsed >= 3 ? (
                                            <span className="badge-danger">
                                                <AlertTriangle className="w-3 h-3 mr-1" />
                                                {borrowing.sessionsElapsed} sessions
                                            </span>
                                        ) : (
                                            <span className="badge-info">
                                                {borrowing.sessionsElapsed}/3 sessions
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Progress bar */}
                                <div className="mb-4">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-dark-400">Progression du remboursement</span>
                                        <span className="text-white font-medium">
                                            {getProgressPercentage(borrowing).toFixed(0)}%
                                        </span>
                                    </div>
                                    <div className="h-3 bg-dark-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-primary-500 to-success-500 rounded-full transition-all"
                                            style={{ width: `${getProgressPercentage(borrowing)}%` }}
                                        />
                                    </div>
                                </div>

                                {/* Details grid */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                    <div>
                                        <p className="text-dark-500">Montant brut</p>
                                        <p className="text-white font-medium">
                                            {formatMoney(borrowing.grossAmount)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-dark-500">Intérêt ({borrowing.interestRate}%)</p>
                                        <p className="text-accent-400 font-medium">
                                            -{formatMoney(borrowing.interestAmount)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-dark-500">Remboursé</p>
                                        <p className="text-success-400 font-medium">
                                            {formatMoney(borrowing.amountRepaid)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-dark-500">Reste à payer</p>
                                        <p className="text-red-400 font-bold">
                                            {formatMoney(borrowing.remainingAmount)}
                                        </p>
                                    </div>
                                </div>

                                {/* Penalties warning */}
                                {borrowing.totalPenalties > 0 && (
                                    <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2">
                                        <AlertTriangle className="w-4 h-4 text-red-400" />
                                        <span className="text-red-400 text-sm">
                                            Pénalité accumulée : {formatMoney(borrowing.totalPenalties)}
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Completed borrowings */}
            {completedBorrowings.length > 0 && (
                <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-success-400" />
                        Emprunts soldés ({completedBorrowings.length})
                    </h2>
                    <div className="space-y-3">
                        {completedBorrowings.slice(0, 5).map((borrowing) => (
                            <div
                                key={borrowing.id}
                                className="flex items-center justify-between p-4 rounded-xl bg-dark-800/30"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-success-500/20 flex items-center justify-center">
                                        <CheckCircle className="w-5 h-5 text-success-400" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">{borrowing.memberName}</p>
                                        <p className="text-xs text-dark-400">
                                            Soldé le {formatDate(borrowing.updatedAt)}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-dark-400">
                                    {formatMoney(borrowing.grossAmount)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Empty state */}
            {borrowings.length === 0 && (
                <div className="glass-card p-12 text-center">
                    <HandCoins className="w-16 h-16 mx-auto mb-4 text-dark-500" />
                    <p className="text-dark-400 mb-2">Aucun emprunt enregistré</p>
                    <p className="text-sm text-dark-500">
                        Les emprunts apparaîtront ici une fois créés pendant les sessions.
                    </p>
                </div>
            )}
        </div>
    );
}
