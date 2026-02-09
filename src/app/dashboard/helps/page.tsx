'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { formatMoney, formatDate } from '@/lib/utils';
import api, { ApiResponse } from '@/services/api';
import {
    HeartHandshake,
    Plus,
    Heart,
    Baby,
    Briefcase,
    GraduationCap,
    Home,
    Activity,
    Loader2,
    CheckCircle,
    Clock,
    AlertTriangle,
    Info,
} from 'lucide-react';

interface HelpType {
    id: number;
    name: string;
    code: string;
    description: string;
    baseAmount: number;
}

interface Help {
    id: number;
    memberId: number;
    memberName: string;
    helpTypeName: string;
    helpTypeCode: string;
    requestedAmount: number;
    approvedAmount: number;
    interceptedAmount: number;
    netAmount: number;
    status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
    debtDetails?: string;
    notes?: string;
    createdAt: string;
}

const helpTypeIcons: Record<string, React.ElementType> = {
    DECES_MEMBRE: Heart,
    DECES_CONJOINT: Heart,
    DECES_ENFANT: Heart,
    DECES_PARENT: Heart,
    NAISSANCE: Baby,
    MARIAGE: Heart,
    SOUTENANCE: GraduationCap,
    MALADIE: Activity,
    DEFAULT: HeartHandshake,
};

export default function HelpsPage() {
    const { user } = useAuthStore();
    const [helpTypes, setHelpTypes] = useState<HelpType[]>([]);
    const [helps, setHelps] = useState<Help[]>([]);
    const [loading, setLoading] = useState(true);
    const [showRequestModal, setShowRequestModal] = useState(false);

    const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const typesResponse = await api.get<ApiResponse<HelpType[]>>('/helps/types');
            setHelpTypes(typesResponse.data.data);

            // Mock helps data for demo
            setHelps([
                {
                    id: 1,
                    memberId: 1,
                    memberName: 'Jean Dupont',
                    helpTypeName: 'Naissance',
                    helpTypeCode: 'NAISSANCE',
                    requestedAmount: 30000,
                    approvedAmount: 30000,
                    interceptedAmount: 15000,
                    netAmount: 15000,
                    status: 'COMPLETED',
                    debtDetails: 'Emprunt #12: 15,000 XAF intercepté',
                    createdAt: '2024-03-15',
                },
                {
                    id: 2,
                    memberId: 2,
                    memberName: 'Marie Kouam',
                    helpTypeName: 'Décès parent',
                    helpTypeCode: 'DECES_PARENT',
                    requestedAmount: 50000,
                    approvedAmount: 50000,
                    interceptedAmount: 0,
                    netAmount: 50000,
                    status: 'COMPLETED',
                    createdAt: '2024-02-20',
                },
                {
                    id: 3,
                    memberId: 3,
                    memberName: 'Pierre Ngono',
                    helpTypeName: 'Soutenance',
                    helpTypeCode: 'SOUTENANCE',
                    requestedAmount: 25000,
                    approvedAmount: 25000,
                    interceptedAmount: 0,
                    netAmount: 25000,
                    status: 'PENDING',
                    createdAt: '2024-04-01',
                },
            ]);
        } catch (err) {
            console.error('Failed to fetch data:', err);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'COMPLETED':
                return <span className="badge-success"><CheckCircle className="w-3 h-3 mr-1" />Versée</span>;
            case 'APPROVED':
                return <span className="badge-info"><CheckCircle className="w-3 h-3 mr-1" />Approuvée</span>;
            case 'PENDING':
                return <span className="badge-warning"><Clock className="w-3 h-3 mr-1" />En attente</span>;
            case 'REJECTED':
                return <span className="badge-danger"><AlertTriangle className="w-3 h-3 mr-1" />Rejetée</span>;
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
                    <h1 className="page-title">Aides Sociales</h1>
                    <p className="page-subtitle">
                        Gestion des demandes d'aide et du fonds social
                    </p>
                </div>
                {isAdmin && (
                    <button
                        onClick={() => setShowRequestModal(true)}
                        className="btn-primary flex items-center gap-2 w-fit"
                    >
                        <Plus className="w-5 h-5" />
                        Nouvelle aide
                    </button>
                )}
            </div>

            {/* Help types grid */}
            <div className="mb-8">
                <h2 className="text-lg font-semibold text-white mb-4">Types d'aides disponibles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {helpTypes.map((type) => {
                        const Icon = helpTypeIcons[type.code] || helpTypeIcons.DEFAULT;
                        return (
                            <div key={type.id} className="glass-card p-4 hover-lift">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center">
                                        <Icon className="w-5 h-5 text-pink-400" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">{type.name}</p>
                                        <p className="text-xs text-dark-400">{type.code}</p>
                                    </div>
                                </div>
                                <p className="text-2xl font-bold text-pink-400">
                                    {formatMoney(type.baseAmount)}
                                </p>
                                {type.description && (
                                    <p className="text-xs text-dark-500 mt-2">{type.description}</p>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Info about debt interception */}
            <div className="glass-card p-4 mb-6 flex items-start gap-3 border-l-4 border-amber-500">
                <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-dark-300">
                    <p className="font-medium text-white mb-1">Interception automatique</p>
                    <p>Si un membre a des dettes (emprunts non remboursés), le montant sera automatiquement déduit de l'aide avant versement.</p>
                </div>
            </div>

            {/* Recent helps */}
            <div className="glass-card p-6">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <HeartHandshake className="w-5 h-5 text-pink-400" />
                    Aides récentes
                </h2>

                <div className="space-y-4">
                    {helps.map((help) => {
                        const Icon = helpTypeIcons[help.helpTypeCode] || helpTypeIcons.DEFAULT;
                        return (
                            <div
                                key={help.id}
                                className="p-4 rounded-xl bg-dark-800/50 hover:bg-dark-700/50 transition-colors"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center">
                                            <Icon className="w-6 h-6 text-pink-400" />
                                        </div>
                                        <div>
                                            <p className="text-white font-semibold">{help.memberName}</p>
                                            <p className="text-sm text-dark-400">{help.helpTypeName}</p>
                                        </div>
                                    </div>
                                    {getStatusBadge(help.status)}
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                    <div>
                                        <p className="text-dark-500">Montant approuvé</p>
                                        <p className="text-white font-medium">
                                            {formatMoney(help.approvedAmount)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-dark-500">Intercepté</p>
                                        <p className={`font-medium ${help.interceptedAmount > 0 ? 'text-amber-400' : 'text-dark-500'}`}>
                                            {help.interceptedAmount > 0 ? `-${formatMoney(help.interceptedAmount)}` : '—'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-dark-500">Net versé</p>
                                        <p className="text-success-400 font-bold">
                                            {formatMoney(help.netAmount)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-dark-500">Date</p>
                                        <p className="text-dark-300">
                                            {formatDate(help.createdAt)}
                                        </p>
                                    </div>
                                </div>

                                {help.debtDetails && (
                                    <div className="mt-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                                        <p className="text-xs text-amber-400">
                                            <Info className="w-3 h-3 inline mr-1" />
                                            {help.debtDetails}
                                        </p>
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    {helps.length === 0 && (
                        <div className="text-center py-8 text-dark-400">
                            <HeartHandshake className="w-12 h-12 mx-auto mb-4 opacity-50" />
                            <p>Aucune aide enregistrée</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
