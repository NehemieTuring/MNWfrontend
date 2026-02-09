'use client';

import { useEffect, useState } from 'react';
import { exerciseService, sessionService, Exercise, Session } from '@/services/mutuelleService';
import { formatMoney, formatDate } from '@/lib/utils';
import { useAuthStore } from '@/stores/authStore';
import {
    Calendar,
    Plus,
    ChevronRight,
    CheckCircle,
    Clock,
    Archive,
    Loader2,
    TrendingUp,
    Users,
    PiggyBank,
} from 'lucide-react';

export default function ExercisesPage() {
    const { user } = useAuthStore();
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
    const [sessions, setSessions] = useState<Session[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingSessions, setLoadingSessions] = useState(false);

    const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

    useEffect(() => {
        fetchExercises();
    }, []);

    const fetchExercises = async () => {
        try {
            const data = await exerciseService.getAll();
            setExercises(data);

            // Auto-select active exercise
            const active = data.find(e => e.status === 'ACTIVE');
            if (active) {
                setSelectedExercise(active);
                fetchSessions(active.id);
            }
        } catch (err) {
            console.error('Failed to fetch exercises:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchSessions = async (exerciseId: number) => {
        setLoadingSessions(true);
        try {
            const data = await sessionService.getByExercise(exerciseId);
            setSessions(data);
        } catch (err) {
            console.error('Failed to fetch sessions:', err);
        } finally {
            setLoadingSessions(false);
        }
    };

    const handleExerciseSelect = (exercise: Exercise) => {
        setSelectedExercise(exercise);
        fetchSessions(exercise.id);
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'ACTIVE':
                return (
                    <span className="badge-success">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Actif
                    </span>
                );
            case 'CLOSED':
                return (
                    <span className="badge-warning">
                        <Clock className="w-3 h-3 mr-1" />
                        Clôturé
                    </span>
                );
            case 'ARCHIVED':
                return (
                    <span className="badge-info">
                        <Archive className="w-3 h-3 mr-1" />
                        Archivé
                    </span>
                );
            default:
                return null;
        }
    };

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
            <div className="page-header flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="page-title">Exercices & Sessions</h1>
                    <p className="page-subtitle">Gérez les exercices annuels et les sessions mensuelles</p>
                </div>
                {isAdmin && (
                    <button className="btn-primary flex items-center gap-2 w-fit">
                        <Plus className="w-5 h-5" />
                        Nouvel exercice
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Exercises list */}
                <div className="lg:col-span-1">
                    <div className="glass-card p-4">
                        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-primary-400" />
                            Exercices
                        </h2>
                        <div className="space-y-2">
                            {exercises.map((exercise) => (
                                <button
                                    key={exercise.id}
                                    onClick={() => handleExerciseSelect(exercise)}
                                    className={`w-full p-4 rounded-xl text-left transition-all ${selectedExercise?.id === exercise.id
                                            ? 'bg-primary-500/20 border border-primary-500/50'
                                            : 'bg-dark-800/50 hover:bg-dark-700/50 border border-transparent'
                                        }`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xl font-bold text-white">
                                            {exercise.year}
                                        </span>
                                        {getStatusBadge(exercise.status)}
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-dark-400">
                                            {exercise.sessionCount} sessions
                                        </span>
                                        <ChevronRight className="w-4 h-4 text-dark-500" />
                                    </div>
                                </button>
                            ))}

                            {exercises.length === 0 && (
                                <div className="text-center py-8 text-dark-400">
                                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                    <p>Aucun exercice</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Exercise details & sessions */}
                <div className="lg:col-span-2 space-y-6">
                    {selectedExercise ? (
                        <>
                            {/* Exercise stats */}
                            <div className="glass-card p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-bold text-white">
                                        Exercice {selectedExercise.year}
                                    </h2>
                                    {getStatusBadge(selectedExercise.status)}
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="p-4 rounded-xl bg-dark-800/50">
                                        <PiggyBank className="w-5 h-5 text-success-400 mb-2" />
                                        <p className="text-2xl font-bold text-white">
                                            {formatMoney(selectedExercise.totalSavings)}
                                        </p>
                                        <p className="text-xs text-dark-400">Épargnes</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-dark-800/50">
                                        <TrendingUp className="w-5 h-5 text-accent-400 mb-2" />
                                        <p className="text-2xl font-bold text-white">
                                            {formatMoney(selectedExercise.totalBorrowings)}
                                        </p>
                                        <p className="text-xs text-dark-400">Emprunts</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-dark-800/50">
                                        <Users className="w-5 h-5 text-primary-400 mb-2" />
                                        <p className="text-2xl font-bold text-white">
                                            {formatMoney(selectedExercise.availableSocialFund)}
                                        </p>
                                        <p className="text-xs text-dark-400">Fonds social</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-dark-800/50">
                                        <Calendar className="w-5 h-5 text-pink-400 mb-2" />
                                        <p className="text-2xl font-bold text-white">
                                            {selectedExercise.sessionCount}/12
                                        </p>
                                        <p className="text-xs text-dark-400">Sessions</p>
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-dark-700/50 grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="text-dark-400">Taux d'intérêt:</span>
                                        <span className="text-white ml-2">{selectedExercise.interestRate}%</span>
                                    </div>
                                    <div>
                                        <span className="text-dark-400">Taux de pénalité:</span>
                                        <span className="text-white ml-2">{selectedExercise.penaltyRate}%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Sessions list */}
                            <div className="glass-card p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-semibold text-white">
                                        Sessions ({sessions.length})
                                    </h3>
                                    {isAdmin && selectedExercise.status === 'ACTIVE' && (
                                        <button className="btn-secondary text-sm py-2">
                                            <Plus className="w-4 h-4 mr-1" />
                                            Nouvelle session
                                        </button>
                                    )}
                                </div>

                                {loadingSessions ? (
                                    <div className="flex justify-center py-8">
                                        <Loader2 className="w-6 h-6 animate-spin text-primary-500" />
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {sessions.map((session) => (
                                            <div
                                                key={session.id}
                                                className="p-4 rounded-xl bg-dark-800/50 hover:bg-dark-700/50 transition-colors cursor-pointer"
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center">
                                                            <span className="text-primary-400 font-bold">
                                                                {session.sessionNumber}
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <p className="text-white font-medium">
                                                                Session {session.sessionNumber}
                                                            </p>
                                                            <p className="text-xs text-dark-400">
                                                                {formatDate(session.sessionDate)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    {session.status === 'OPEN' ? (
                                                        <span className="badge-success">Ouverte</span>
                                                    ) : (
                                                        <span className="badge-warning">Fermée</span>
                                                    )}
                                                </div>
                                                <div className="grid grid-cols-3 gap-4 mt-3 pt-3 border-t border-dark-700/30 text-sm">
                                                    <div>
                                                        <p className="text-dark-500">Épargnes</p>
                                                        <p className="text-success-400 font-medium">
                                                            {formatMoney(session.totalSavings)}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-dark-500">Emprunts</p>
                                                        <p className="text-accent-400 font-medium">
                                                            {formatMoney(session.totalBorrowings)}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-dark-500">Remboursements</p>
                                                        <p className="text-primary-400 font-medium">
                                                            {formatMoney(session.totalRefunds)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}

                                        {sessions.length === 0 && (
                                            <div className="text-center py-8 text-dark-400">
                                                <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                                <p>Aucune session pour cet exercice</p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="glass-card p-12 text-center">
                            <Calendar className="w-16 h-16 mx-auto mb-4 text-dark-500" />
                            <p className="text-dark-400">
                                Sélectionnez un exercice pour voir les détails
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
