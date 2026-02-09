import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
});

const outfit = Outfit({
    subsets: ['latin'],
    variable: '--font-outfit',
});

export const metadata: Metadata = {
    title: 'Mutuelle Néhémie - Gestion de Mutuelle',
    description: 'Plateforme de gestion de la Mutuelle Néhémie pour les enseignants de l\'ENSPY',
    keywords: ['mutuelle', 'épargne', 'emprunt', 'aide sociale', 'gestion financière'],
    authors: [{ name: 'Mutuelle Néhémie Team' }],
    openGraph: {
        title: 'Mutuelle Néhémie',
        description: 'Plateforme de gestion de mutuelle associative',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr" suppressHydrationWarning>
            <body className={`${inter.variable} ${outfit.variable} antialiased`}>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
