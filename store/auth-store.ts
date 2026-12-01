import { create } from "zustand";

import type { AuthResponse, AuthUser } from "@/types/auth.type";

type AuthStore = {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setSession: (session: AuthResponse) => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  setSession: ({ accessToken, refreshToken, ...user }) =>
    set({ user, accessToken, refreshToken, isAuthenticated: true }),
}));