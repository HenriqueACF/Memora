import { create } from 'zustand';

import type { Usuario } from '@/types';

interface AuthState {
    user: Usuario | null;
    accessToken: string | null;
    refreshToken: string | null;
    setSession: (user: Usuario, accessToken: string, refreshToken: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    accessToken: null,
    refreshToken: null,
    setSession: (user, accessToken, refreshToken) => set({ user, accessToken, refreshToken }),
    logout: () => set({ user: null, accessToken: null, refreshToken: null }),
}));
