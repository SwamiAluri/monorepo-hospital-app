import React, { createContext, useContext, useEffect, useState } from "react";
import { authLogin, authRegister } from "../lib/backend";

type User = { id: string; email: string; fullName?: string } | null;

type AuthContextValue = {
  token: string | null;
  user: User;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (email: string, password: string, fullName?: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("auth_token"));
  const [user, setUser] = useState<User>(() => {
    try {
      const s = localStorage.getItem("auth_user");
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (token) localStorage.setItem("auth_token", token); else localStorage.removeItem("auth_token");
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem("auth_user", JSON.stringify(user)); else localStorage.removeItem("auth_user");
  }, [user]);

  async function login(email: string, password: string) {
    const res = await authLogin(email, password);
    setToken(res.token);
    setUser(res.user ?? null);
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  async function register(email: string, password: string, fullName?: string) {
    const res = await authRegister(email, password, fullName);
    if ((res as any).token) {
      const r = res as any;
      setToken(r.token);
      setUser(r.user ?? null);
    }
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
