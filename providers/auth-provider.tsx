"use client";

import { AuthResponse, AuthUser } from "@/types/auth.type";
import { createContext, useState, type ReactNode } from "react";

type AuthContextType = {
  user: AuthUser | null;
  setSession: (session: AuthResponse) => void;
  clearSession: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
  initialUser,
}: {
  children: ReactNode;
  initialUser: AuthUser | null;
}) {
  const [user, setUser] = useState<{
    data: AuthUser | null;
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
  }>({
    data: initialUser,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
  });

  function setSession(session: AuthResponse) {
    const { accessToken, refreshToken, ...data } = session;
    setUser({ data, accessToken, refreshToken, isAuthenticated: true });
  }

  function clearSession() {
    setUser({
      data: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
    });
  }

  return (
    <AuthContext.Provider
      value={{ setSession, clearSession, user: user.data }}
    >
      {children}
    </AuthContext.Provider>
  );
}
