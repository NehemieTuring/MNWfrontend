'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import Link from 'next/link';
import {
    Users,
    Calendar,
    PiggyBank,
    HandCoins,
    HeartHandshake,
    BarChart3,
    Shield,
    ArrowRight,
    Sparkles,
} from 'lucide-react';

export default function HomePage() {
    const router = useRouter();
    const { isAuthenticated } = useAuthStore();

    useEffect(() => {
        if (isAuthenticated) {
            router.push('/dashboard');
        }
    }, [isAuthenticated, router]);

    const features = [
        {
            icon: Users,
            title: 'Gestion des Membres',
            description: 'Inscriptions, paiements et suivi des statuts en temps réel',
        },
        {
            icon: Calendar,
            title: 'Exercices & Sessions',
            description: '12 sessions par exercice avec clôture automatique',
        },
        {
            icon: PiggyBank,
            title: 'Épargnes',
            description: 'Suivi des cotisations mensuelles et cumuls',
        },
        {
            icon: HandCoins,
            title: 'Emprunts',
            description: 'Système de paliers avec intérêts précomptés',
        },
        {
            icon: HeartHandshake,
            title: 'Aides Sociales',
            description: 'Distribution avec interception automatique des dettes',
        },
        {
            icon: BarChart3,
            title: 'Renflouement',
            description: 'Calcul automatique à la clôture d\'exercice',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-950">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                {/* Background decorations */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent-500/20 rounded-full blur-3xl" />
                </div>

                <nav className="relative z-10 flex items-center justify-between px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                            <Shield className="w-7 h-7 text-white" />
                        </div>
                        <span className="text-2xl font-bold font-heading text-white">
                            Mutuelle Néhémie
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/auth/login"
                            className="px-6 py-2.5 text-white/80 hover:text-white transition-colors"
                        >
                            Connexion
                        </Link>
                        <Link
                            href="/auth/register"
                            className="btn-primary"
                        >
                            S'inscrire
                        </Link>
                    </div>
                </nav>

                <div className="relative z-10 px-8 py-20 max-w-7xl mx-auto">
                    <div className="text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-8">
                            <Sparkles className="w-4 h-4 text-primary-400" />
                            <span className="text-sm text-primary-300">
                                Plateforme de gestion moderne
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6 leading-tight">
                            Gérez votre{' '}
                            <span className="gradient-text">Mutuelle</span>
                            <br />
                            en toute simplicité
                        </h1>

                        <p className="text-xl text-dark-300 max-w-2xl mx-auto mb-12">
                            Une solution complète pour gérer les membres, épargnes, emprunts et aides sociales
                            de votre mutuelle associative.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/auth/register" className="btn-primary flex items-center gap-2">
                                Commencer maintenant
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link href="/auth/login" className="btn-secondary">
                                Se connecter
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="px-8 py-20 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">
                        Fonctionnalités principales
                    </h2>
                    <p className="text-dark-400 max-w-2xl mx-auto">
                        Tout ce dont vous avez besoin pour gérer efficacement votre mutuelle
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="glass-card p-8 hover-lift group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon className="w-7 h-7 text-primary-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-dark-400">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-dark-700/50 px-8 py-12">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                            <Shield className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg font-semibold text-white">
                            Mutuelle Néhémie
                        </span>
                    </div>
                    <p className="text-dark-400 text-sm">
                        © {new Date().getFullYear()} Mutuelle Néhémie. Tous droits réservés.
                    </p>
                </div>
            </footer>
        </div>
    );
}
