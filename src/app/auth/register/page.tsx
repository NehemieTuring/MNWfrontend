'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '@/stores/authStore';
import { authService } from '@/services/authService';
import {
    Shield,
    Mail,
    Lock,
    User,
    Phone,
    Loader2,
    Eye,
    EyeOff,
    AlertCircle,
    CheckCircle,
} from 'lucide-react';

const registerSchema = z
    .object({
        firstName: z.string().min(2, 'Prénom requis (min. 2 caractères)'),
        lastName: z.string().min(2, 'Nom requis (min. 2 caractères)'),
        email: z.string()
            .min(1, 'Email requis')
            .regex(
                /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                'Email invalide'
            ),
        phoneNumber: z
            .string()
            .regex(/^6[0-9]{8}$/, 'Format camerounais requis (6XXXXXXXX)')
            .optional()
            .or(z.literal('')),
        password: z
            .string()
            .min(8, 'Minimum 8 caractères')
            .regex(/[A-Z]/, 'Au moins une majuscule')
            .regex(/[0-9]/, 'Au moins un chiffre'),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Les mots de passe ne correspondent pas',
        path: ['confirmPassword'],
    });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
    const router = useRouter();
    const { setAuth, setLoading, isLoading } = useAuthStore();
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<RegisterForm>({
        resolver: zodResolver(registerSchema),
    });

    const password = watch('password', '');

    const passwordChecks = [
        { label: 'Minimum 8 caractères', check: password.length >= 8 },
        { label: 'Une lettre majuscule', check: /[A-Z]/.test(password) },
        { label: 'Un chiffre', check: /[0-9]/.test(password) },
    ];

    const onSubmit = async (data: RegisterForm) => {
        setLoading(true);
        setError(null);

        try {
            const response = await authService.register({
                ...data,
                phoneNumber: data.phoneNumber || undefined,
                preferredLanguage: 'fr',
            });
            setAuth(response.user, response.accessToken, response.refreshToken);
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || "Erreur lors de l'inscription");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-950 flex items-center justify-center p-4 py-12">
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -left-40 w-80 h-80 bg-accent-500/20 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-3">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                            <Shield className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-2xl font-bold font-heading text-white">
                            Mutuelle Néhémie
                        </span>
                    </Link>
                </div>

                {/* Register card */}
                <div className="glass-card p-8">
                    <h1 className="text-2xl font-bold text-white text-center mb-2">
                        Inscription
                    </h1>
                    <p className="text-dark-400 text-center mb-8">
                        Rejoignez la Mutuelle Néhémie
                    </p>

                    {/* Error message */}
                    {error && (
                        <div className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                            <span className="text-sm">{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {/* Name fields */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">
                                    Prénom
                                </label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                                    <input
                                        type="text"
                                        {...register('firstName')}
                                        className="input-primary pl-12"
                                        placeholder="Jean"
                                    />
                                </div>
                                {errors.firstName && (
                                    <p className="mt-1 text-xs text-red-400">{errors.firstName.message}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">
                                    Nom
                                </label>
                                <input
                                    type="text"
                                    {...register('lastName')}
                                    className="input-primary"
                                    placeholder="Dupont"
                                />
                                {errors.lastName && (
                                    <p className="mt-1 text-xs text-red-400">{errors.lastName.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                                <input
                                    type="email"
                                    {...register('email')}
                                    className="input-primary pl-12"
                                    placeholder="votre@email.com"
                                />
                            </div>
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2">
                                Téléphone <span className="text-dark-500">(optionnel)</span>
                            </label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                                <input
                                    type="tel"
                                    {...register('phoneNumber')}
                                    className="input-primary pl-12"
                                    placeholder="6XXXXXXXX"
                                />
                            </div>
                            {errors.phoneNumber && (
                                <p className="mt-1 text-xs text-red-400">{errors.phoneNumber.message}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2">
                                Mot de passe
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    {...register('password')}
                                    className="input-primary pl-12 pr-12"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-300"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            {/* Password strength */}
                            <div className="mt-2 space-y-1">
                                {passwordChecks.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2 text-xs">
                                        <CheckCircle
                                            className={`w-3.5 h-3.5 ${item.check ? 'text-success-500' : 'text-dark-500'
                                                }`}
                                        />
                                        <span className={item.check ? 'text-success-400' : 'text-dark-500'}>
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Confirm password */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2">
                                Confirmer le mot de passe
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    {...register('confirmPassword')}
                                    className="input-primary pl-12"
                                    placeholder="••••••••"
                                />
                            </div>
                            {errors.confirmPassword && (
                                <p className="mt-1 text-xs text-red-400">{errors.confirmPassword.message}</p>
                            )}
                        </div>

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn-primary w-full flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Inscription...
                                </>
                            ) : (
                                "S'inscrire"
                            )}
                        </button>
                    </form>

                    {/* Login link */}
                    <p className="mt-8 text-center text-dark-400">
                        Déjà membre ?{' '}
                        <Link
                            href="/auth/login"
                            className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
                        >
                            Se connecter
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
