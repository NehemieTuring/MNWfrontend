'use client';

import { Loader2 } from 'lucide-react';

interface LoadingProps {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
    fullScreen?: boolean;
}

export function Loading({ size = 'md', text, fullScreen = false }: LoadingProps) {
    const sizes = {
        sm: 'w-5 h-5',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
    };

    if (fullScreen) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-dark-900/80 backdrop-blur-sm z-50">
                <div className="text-center">
                    <Loader2 className={`${sizes[size]} animate-spin text-primary-500 mx-auto`} />
                    {text && <p className="mt-4 text-dark-300">{text}</p>}
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className={`${sizes[size]} animate-spin text-primary-500`} />
            {text && <p className="mt-4 text-dark-400">{text}</p>}
        </div>
    );
}
