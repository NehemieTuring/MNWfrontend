import axios, { AxiosInstance, AxiosError } from 'axios';
import { useAuthStore } from '@/stores/authStore';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// Create axios instance
const api: AxiosInstance = axios.create({
    baseURL: `${API_URL}/api`,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

// Request interceptor - add auth token
api.interceptors.request.use(
    (config) => {
        const { accessToken } = useAuthStore.getState();
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        // Add language header
        const lang = typeof window !== 'undefined'
            ? localStorage.getItem('lang') || 'fr'
            : 'fr';
        config.headers['Accept-Language'] = lang;

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - handle errors
api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as any;

        // If 401 and not already retrying, try to refresh token
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            const { refreshToken, logout } = useAuthStore.getState();

            if (refreshToken) {
                try {
                    const response = await axios.post(`${API_URL}/api/auth/refresh`, null, {
                        params: { refreshToken },
                    });

                    const { accessToken: newAccessToken, user } = response.data.data;
                    useAuthStore.getState().setAuth(user, newAccessToken, refreshToken);

                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    logout();
                    window.location.href = '/auth/login';
                    return Promise.reject(refreshError);
                }
            } else {
                logout();
                window.location.href = '/auth/login';
            }
        }

        return Promise.reject(error);
    }
);

export default api;

// API Response types
export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
    timestamp: string;
}

export interface PaginatedResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}
