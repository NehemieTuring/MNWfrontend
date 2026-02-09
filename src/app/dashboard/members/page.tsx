'use client';

import { useEffect, useState } from 'react';
import { memberService, Member } from '@/services/mutuelleService';
import {
    Users,
    Search,
    Filter,
    Plus,
    MoreVertical,
    CheckCircle,
    XCircle,
    AlertTriangle,
    Loader2,
    Eye,
    CreditCard,
} from 'lucide-react';

function formatMoney(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XAF',
        minimumFractionDigits: 0,
    }).format(amount);
}

export default function MembersPage() {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState<'all' | 'active' | 'insolvent'>('all');

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const data = await memberService.getAll();
            setMembers(data);
        } catch (err) {
            console.error('Failed to fetch members:', err);
        } finally {
            setLoading(false);
        }
    };

    const filteredMembers = members.filter((member) => {
        const matchesSearch =
            member.user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.user.email.toLowerCase().includes(searchQuery.toLowerCase());

        if (filter === 'active') {
            return matchesSearch && member.user.active && member.isInGoodStanding;
        }
        if (filter === 'insolvent') {
            return matchesSearch && member.isInsolvent;
        }
        return matchesSearch;
    });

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
                    <h1 className="page-title">Gestion des Membres</h1>
                    <p className="page-subtitle">{members.length} membres enregistrés</p>
                </div>
                <button className="btn-primary flex items-center gap-2 w-fit">
                    <Plus className="w-5 h-5" />
                    Nouveau membre
                </button>
            </div>

            {/* Filters */}
            <div className="glass-card p-4 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                        <input
                            type="text"
                            placeholder="Rechercher un membre..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="input-primary pl-12"
                        />
                    </div>

                    {/* Filter buttons */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === 'all'
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-dark-800/50 text-dark-300 hover:text-white'
                                }`}
                        >
                            Tous
                        </button>
                        <button
                            onClick={() => setFilter('active')}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === 'active'
                                    ? 'bg-success-500 text-white'
                                    : 'bg-dark-800/50 text-dark-300 hover:text-white'
                                }`}
                        >
                            Actifs
                        </button>
                        <button
                            onClick={() => setFilter('insolvent')}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === 'insolvent'
                                    ? 'bg-amber-500 text-white'
                                    : 'bg-dark-800/50 text-dark-300 hover:text-white'
                                }`}
                        >
                            Insolvables
                        </button>
                    </div>
                </div>
            </div>

            {/* Members table */}
            <div className="table-container bg-white/5 dark:bg-dark-800/50">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th className="table-header">Membre</th>
                                <th className="table-header">Contact</th>
                                <th className="table-header">Inscription</th>
                                <th className="table-header">Couronne</th>
                                <th className="table-header">Épargnes</th>
                                <th className="table-header">Statut</th>
                                <th className="table-header text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-dark-700/50">
                            {filteredMembers.map((member) => (
                                <tr key={member.id} className="table-row">
                                    <td className="table-cell">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold text-sm">
                                                {member.user.firstName?.charAt(0)}
                                                {member.user.lastName?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-medium text-white">
                                                    {member.user.fullName}
                                                </p>
                                                <p className="text-sm text-dark-400">
                                                    ID: {member.id}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="table-cell">
                                        <p className="text-dark-300">{member.user.email}</p>
                                        {member.user.phoneNumber && (
                                            <p className="text-sm text-dark-500">
                                                {member.user.phoneNumber}
                                            </p>
                                        )}
                                    </td>
                                    <td className="table-cell">
                                        <div className="flex items-center gap-2">
                                            {member.inscriptionComplete ? (
                                                <CheckCircle className="w-4 h-4 text-success-400" />
                                            ) : (
                                                <XCircle className="w-4 h-4 text-dark-500" />
                                            )}
                                            <span className={member.inscriptionComplete ? 'text-success-400' : 'text-dark-400'}>
                                                {formatMoney(member.inscriptionPaid)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="table-cell">
                                        <div className="flex items-center gap-2">
                                            {member.socialCrownComplete ? (
                                                <CheckCircle className="w-4 h-4 text-success-400" />
                                            ) : (
                                                <XCircle className="w-4 h-4 text-dark-500" />
                                            )}
                                            <span className={member.socialCrownComplete ? 'text-success-400' : 'text-dark-400'}>
                                                {formatMoney(member.socialCrownPaid)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="table-cell">
                                        <span className="money-positive">
                                            {formatMoney(member.totalSavings)}
                                        </span>
                                    </td>
                                    <td className="table-cell">
                                        {member.isInsolvent ? (
                                            <span className="badge-danger">
                                                <AlertTriangle className="w-3 h-3 mr-1" />
                                                Insolvable
                                            </span>
                                        ) : member.isInGoodStanding ? (
                                            <span className="badge-success">
                                                <CheckCircle className="w-3 h-3 mr-1" />
                                                En règle
                                            </span>
                                        ) : (
                                            <span className="badge-warning">
                                                <AlertTriangle className="w-3 h-3 mr-1" />
                                                Incomplet
                                            </span>
                                        )}
                                    </td>
                                    <td className="table-cell text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                className="p-2 rounded-lg bg-dark-700/50 text-dark-300 hover:text-white hover:bg-dark-600/50 transition-colors"
                                                title="Voir détails"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button
                                                className="p-2 rounded-lg bg-dark-700/50 text-dark-300 hover:text-white hover:bg-dark-600/50 transition-colors"
                                                title="Paiement"
                                            >
                                                <CreditCard className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Empty state */}
                {filteredMembers.length === 0 && (
                    <div className="text-center py-12">
                        <Users className="w-12 h-12 text-dark-500 mx-auto mb-4" />
                        <p className="text-dark-400">Aucun membre trouvé</p>
                    </div>
                )}
            </div>
        </div>
    );
}
