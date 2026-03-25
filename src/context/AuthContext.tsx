"use client";

import React, { createContext, useContext, useMemo, useState } from "react";

type User = {
  name: string;
  email: string;
} | null;

type AuthContextType = {
  user: User;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(() => {
    if (typeof window === "undefined") return null;
    const stored = localStorage.getItem("deliveryhub-user");
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      localStorage.removeItem("deliveryhub-user");
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const normalizedEmail = email.trim().toLowerCase();
    const registered = localStorage.getItem(
      `deliveryhub-registered-${normalizedEmail}`,
    );

    if (!registered) {
      setLoading(false);
      throw new Error("No account found.");
    }

    const userData = JSON.parse(registered);
    if (userData.password !== password) {
      setLoading(false);
      throw new Error("Invalid password.");
    }

    const newUser = {
      name: userData.name,
      email: normalizedEmail,
    };

    localStorage.setItem("deliveryhub-user", JSON.stringify(newUser));
    setUser(newUser);
    setLoading(false);
  };

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const normalizedEmail = email.trim().toLowerCase();
    if (!name || !email || !password) {
      setLoading(false);
      throw new Error("All fields are required.");
    }

    if (localStorage.getItem(`deliveryhub-registered-${normalizedEmail}`)) {
      setLoading(false);
      throw new Error("Email already registered.");
    }

    const newUser = { name, email: normalizedEmail, password };
    localStorage.setItem(
      `deliveryhub-registered-${normalizedEmail}`,
      JSON.stringify(newUser),
    );

    localStorage.setItem(
      "deliveryhub-user",
      JSON.stringify({ name, email: normalizedEmail }),
    );
    setUser({ name, email: normalizedEmail });
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("deliveryhub-user");
  };

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
