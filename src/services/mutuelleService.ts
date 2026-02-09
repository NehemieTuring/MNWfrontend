import api, { ApiResponse } from './api';

export interface Member {
    id: number;
    user: {
        id: number;
        email: string;
        firstName: string;
        lastName: string;
        fullName: string;
        phoneNumber?: string;
        role: string;
        active: boolean;
    };
    inscriptionPaid: number;
    socialCrownPaid: number;
    totalSavings: number;
    inscriptionComplete: boolean;
    socialCrownComplete: boolean;
    isInGoodStanding: boolean;
    isInsolvent: boolean;
    isSociallyInsolvent: boolean;
    borrowingCapacity: number;
    totalDebt: number;
    createdAt: string;
    updatedAt: string;
}

export interface Exercise {
    id: number;
    year: number;
    status: 'ACTIVE' | 'CLOSED' | 'ARCHIVED';
    interestRate: number;
    penaltyRate: number;
    inscriptionAmount: number;
    socialFundAmount: number;
    renflouementAmount?: number;
    totalHelpsAmount: number;
    totalAgapesAmount: number;
    totalSavings: number;
    totalBorrowings: number;
    totalRefunds: number;
    sessionCount: number;
    availableSocialFund: number;
    createdAt: string;
    updatedAt: string;
}

export interface Session {
    id: number;
    exerciseId: number;
    exerciseYear: number;
    sessionDate: string;
    sessionNumber: number;
    status: 'OPEN' | 'CLOSED';
    totalSavings: number;
    totalBorrowings: number;
    totalRefunds: number;
    totalPenalties: number;
    agapeAmount: number;
    notes?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Borrowing {
    id: number;
    memberId: number;
    memberName: string;
    sessionId: number;
    exerciseId: number;
    grossAmount: number;
    interestAmount: number;
    netAmount: number;
    interestRate: number;
    amountRepaid: number;
    remainingAmount: number;
    totalPenalties: number;
    sessionsElapsed: number;
    isFullyRepaid: boolean;
    notes?: string;
    createdAt: string;
    updatedAt: string;
}

export interface DashboardStats {
    currentExerciseYear: number;
    currentSessionNumber: number;
    totalMembers: number;
    activeMembers: number;
    insolventMembers: number;
    totalSavings: number;
    totalBorrowings: number;
    totalRefunds: number;
    outstandingLoans: number;
    totalSocialFund: number;
    availableSocialFund: number;
    totalHelpsDistributed: number;
    totalAgapes: number;
    pendingRenflouements: number;
    totalRenflouementAmount: number;
}

export const memberService = {
    getAll: async (): Promise<Member[]> => {
        const response = await api.get<ApiResponse<Member[]>>('/members');
        return response.data.data;
    },

    getActive: async (): Promise<Member[]> => {
        const response = await api.get<ApiResponse<Member[]>>('/members/active');
        return response.data.data;
    },

    getById: async (id: number): Promise<Member> => {
        const response = await api.get<ApiResponse<Member>>(`/members/${id}`);
        return response.data.data;
    },

    getByUserId: async (userId: number): Promise<Member> => {
        const response = await api.get<ApiResponse<Member>>(`/members/user/${userId}`);
        return response.data.data;
    },

    getInsolvent: async (): Promise<Member[]> => {
        const response = await api.get<ApiResponse<Member[]>>('/members/insolvent');
        return response.data.data;
    },

    payInscription: async (id: number, amount: number): Promise<Member> => {
        const response = await api.post<ApiResponse<Member>>(
            `/members/${id}/pay-inscription`,
            null,
            { params: { amount } }
        );
        return response.data.data;
    },

    paySocialCrown: async (id: number, amount: number): Promise<Member> => {
        const response = await api.post<ApiResponse<Member>>(
            `/members/${id}/pay-social-crown`,
            null,
            { params: { amount } }
        );
        return response.data.data;
    },
};

export const exerciseService = {
    getAll: async (): Promise<Exercise[]> => {
        const response = await api.get<ApiResponse<Exercise[]>>('/exercises');
        return response.data.data;
    },

    getActive: async (): Promise<Exercise> => {
        const response = await api.get<ApiResponse<Exercise>>('/exercises/active');
        return response.data.data;
    },

    getById: async (id: number): Promise<Exercise> => {
        const response = await api.get<ApiResponse<Exercise>>(`/exercises/${id}`);
        return response.data.data;
    },

    create: async (data: { year: number; interestRate?: number; penaltyRate?: number }): Promise<Exercise> => {
        const response = await api.post<ApiResponse<Exercise>>('/exercises', data);
        return response.data.data;
    },

    close: async (id: number): Promise<Exercise> => {
        const response = await api.post<ApiResponse<Exercise>>(`/exercises/${id}/close`);
        return response.data.data;
    },
};

export const sessionService = {
    getByExercise: async (exerciseId: number): Promise<Session[]> => {
        const response = await api.get<ApiResponse<Session[]>>(`/sessions/exercise/${exerciseId}`);
        return response.data.data;
    },

    getById: async (id: number): Promise<Session> => {
        const response = await api.get<ApiResponse<Session>>(`/sessions/${id}`);
        return response.data.data;
    },

    create: async (data: { exerciseId: number; sessionDate: string; notes?: string }): Promise<Session> => {
        const response = await api.post<ApiResponse<Session>>('/sessions', null, { params: data });
        return response.data.data;
    },

    close: async (id: number): Promise<Session> => {
        const response = await api.post<ApiResponse<Session>>(`/sessions/${id}/close`);
        return response.data.data;
    },

    recordSaving: async (data: { memberId: number; sessionId: number; amount: number; notes?: string }): Promise<void> => {
        await api.post('/sessions/savings', data);
    },

    createBorrowing: async (data: { memberId: number; sessionId: number; amount: number; notes?: string }): Promise<Borrowing> => {
        const response = await api.post<ApiResponse<Borrowing>>('/sessions/borrowings', data);
        return response.data.data;
    },

    getActiveBorrowings: async (): Promise<Borrowing[]> => {
        const response = await api.get<ApiResponse<Borrowing[]>>('/sessions/borrowings/active');
        return response.data.data;
    },
};

export const dashboardService = {
    getStats: async (): Promise<DashboardStats> => {
        const response = await api.get<ApiResponse<DashboardStats>>('/dashboard/stats');
        return response.data.data;
    },
};
