'use client';

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatMoney(amount: number, currency = 'XAF'): string {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
    }).format(amount);
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
    const defaultOptions: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };
    return new Date(date).toLocaleDateString('fr-FR', options || defaultOptions);
}

export function formatDateTime(date: string | Date): string {
    return new Date(date).toLocaleString('fr-FR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export function getInitials(firstName?: string, lastName?: string): string {
    const first = firstName?.charAt(0) || '';
    const last = lastName?.charAt(0) || '';
    return `${first}${last}`.toUpperCase();
}

export function getStatusColor(status: string): string {
    const colors: Record<string, string> = {
        ACTIVE: 'success',
        OPEN: 'success',
        CLOSED: 'warning',
        ARCHIVED: 'info',
        PENDING: 'warning',
        COMPLETED: 'success',
        CANCELLED: 'danger',
        APPROVED: 'success',
        REJECTED: 'danger',
    };
    return colors[status] || 'info';
}
