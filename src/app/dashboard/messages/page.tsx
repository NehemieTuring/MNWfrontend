'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { formatDate } from '@/lib/utils';
import {
    MessageCircle,
    Send,
    Search,
    Plus,
    User,
    Clock,
    CheckCheck,
    Bell,
    Users,
} from 'lucide-react';

interface Message {
    id: number;
    senderId: number;
    senderName: string;
    subject: string;
    content: string;
    isRead: boolean;
    isBroadcast: boolean;
    createdAt: string;
}

export default function MessagesPage() {
    const { user } = useAuthStore();
    const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

    const [messages] = useState<Message[]>([
        {
            id: 1,
            senderId: 0,
            senderName: 'Administration',
            subject: 'Rappel: Session de Mars',
            content: 'Chers membres, nous vous rappelons que la session de mars aura lieu le 15 mars 2024. Merci de prévoir vos cotisations.',
            isRead: true,
            isBroadcast: true,
            createdAt: '2024-03-10T10:00:00',
        },
        {
            id: 2,
            senderId: 0,
            senderName: 'Administration',
            subject: 'Clôture exercice 2023',
            content: "L'exercice 2023 a été clôturé. Le montant du renflouement a été calculé et sera communiqué individuellement.",
            isRead: false,
            isBroadcast: true,
            createdAt: '2024-01-15T08:30:00',
        },
        {
            id: 3,
            senderId: 0,
            senderName: 'Administration',
            subject: 'Nouvelle aide disponible',
            content: 'Un nouveau type d\'aide pour les soutenances de thèse a été ajouté. Montant: 25,000 XAF.',
            isRead: true,
            isBroadcast: true,
            createdAt: '2024-01-05T14:00:00',
        },
    ]);

    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredMessages = messages.filter(
        (m) =>
            m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
            m.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const unreadCount = messages.filter((m) => !m.isRead).length;

    return (
        <div>
            {/* Page header */}
            <div className="page-header flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="page-title">Messages</h1>
                    <p className="page-subtitle">
                        {unreadCount > 0
                            ? `${unreadCount} message(s) non lu(s)`
                            : 'Tous les messages ont été lus'}
                    </p>
                </div>
                {isAdmin && (
                    <button className="btn-primary flex items-center gap-2 w-fit">
                        <Send className="w-5 h-5" />
                        Nouveau message
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Messages list */}
                <div className="lg:col-span-1">
                    <div className="glass-card p-4">
                        {/* Search */}
                        <div className="relative mb-4">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                            <input
                                type="text"
                                placeholder="Rechercher..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="input-primary pl-12"
                            />
                        </div>

                        {/* Messages */}
                        <div className="space-y-2 max-h-[600px] overflow-y-auto scrollbar-thin">
                            {filteredMessages.map((message) => (
                                <button
                                    key={message.id}
                                    onClick={() => setSelectedMessage(message)}
                                    className={`w-full p-4 rounded-xl text-left transition-all ${selectedMessage?.id === message.id
                                            ? 'bg-primary-500/20 border border-primary-500/50'
                                            : message.isRead
                                                ? 'bg-dark-800/30 hover:bg-dark-800/50'
                                                : 'bg-dark-800/50 hover:bg-dark-700/50 border-l-4 border-primary-500'
                                        }`}
                                >
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-2">
                                            {message.isBroadcast ? (
                                                <Users className="w-4 h-4 text-primary-400" />
                                            ) : (
                                                <User className="w-4 h-4 text-dark-400" />
                                            )}
                                            <span className="text-sm text-dark-400">
                                                {message.senderName}
                                            </span>
                                        </div>
                                        {!message.isRead && (
                                            <span className="w-2 h-2 rounded-full bg-primary-500" />
                                        )}
                                    </div>
                                    <p
                                        className={`font-medium mb-1 line-clamp-1 ${message.isRead ? 'text-dark-300' : 'text-white'
                                            }`}
                                    >
                                        {message.subject}
                                    </p>
                                    <p className="text-sm text-dark-500 line-clamp-2">
                                        {message.content}
                                    </p>
                                    <div className="flex items-center gap-2 mt-2 text-xs text-dark-500">
                                        <Clock className="w-3 h-3" />
                                        {formatDate(message.createdAt)}
                                    </div>
                                </button>
                            ))}

                            {filteredMessages.length === 0 && (
                                <div className="text-center py-8 text-dark-400">
                                    <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                    <p>Aucun message</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Message detail */}
                <div className="lg:col-span-2">
                    {selectedMessage ? (
                        <div className="glass-card p-6">
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        {selectedMessage.isBroadcast && (
                                            <span className="badge-info">
                                                <Users className="w-3 h-3 mr-1" />
                                                Diffusion
                                            </span>
                                        )}
                                    </div>
                                    <h2 className="text-xl font-bold text-white">
                                        {selectedMessage.subject}
                                    </h2>
                                </div>
                                <div className="text-right text-sm text-dark-400">
                                    <p className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        {formatDate(selectedMessage.createdAt)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 pb-6 border-b border-dark-700/50">
                                <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
                                    <User className="w-6 h-6 text-primary-400" />
                                </div>
                                <div>
                                    <p className="text-white font-medium">
                                        {selectedMessage.senderName}
                                    </p>
                                    <p className="text-sm text-dark-400">Administrateur</p>
                                </div>
                            </div>

                            <div className="py-6">
                                <p className="text-dark-200 whitespace-pre-wrap leading-relaxed">
                                    {selectedMessage.content}
                                </p>
                            </div>

                            {selectedMessage.isRead && (
                                <div className="flex items-center gap-2 text-sm text-dark-500 pt-4 border-t border-dark-700/50">
                                    <CheckCheck className="w-4 h-4" />
                                    Lu
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="glass-card p-12 text-center">
                            <Bell className="w-16 h-16 mx-auto mb-4 text-dark-500" />
                            <p className="text-dark-400 mb-2">
                                Sélectionnez un message pour le lire
                            </p>
                            <p className="text-sm text-dark-500">
                                Les annonces importantes de la mutuelle apparaissent ici.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
