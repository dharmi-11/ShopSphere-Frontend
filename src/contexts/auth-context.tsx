"use client";

import { createContext, useEffect, useEffectEvent, useState } from "react";
import { apiRequest } from "@/lib/api";
import {
  clearStoredAuth,
  getStoredToken,
  getStoredUser,
  storeAuth,
} from "@/lib/storage";
import { AuthResponse, AuthUser } from "@/types";

interface LoginInput {
  email: string;
  password: string;
}

interface RegisterInput extends LoginInput {
  name: string;
  phone?: string;
  address?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<AuthUser>;
  register: (input: RegisterInput) => Promise<AuthUser>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const hydrateAuth = useEffectEvent(() => {
    const savedToken = getStoredToken();
    const savedUser = getStoredUser();

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(savedUser);
    }

    setIsLoading(false);
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      hydrateAuth();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  async function syncAuthResponse(authResponse: AuthResponse) {
    setToken(authResponse.accessToken);
    setUser(authResponse.user);
    storeAuth(authResponse.accessToken, authResponse.user);
    return authResponse.user;
  }

  async function login(input: LoginInput) {
    const response = await apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
    });

    return syncAuthResponse(response);
  }

  async function register(input: RegisterInput) {
    const response = await apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(input),
    });

    return syncAuthResponse(response);
  }

  async function refreshProfile() {
    const savedToken = getStoredToken();

    if (!savedToken) {
      return;
    }

    const profile = await apiRequest<AuthUser>("/auth/profile", {}, savedToken);
    setUser(profile);
    storeAuth(savedToken, profile);
  }

  function logout() {
    setToken(null);
    setUser(null);
    clearStoredAuth();
  }

  const value = {
    user,
    token,
    isLoading,
    isAuthenticated: Boolean(user && token),
    login,
    register,
    logout,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
