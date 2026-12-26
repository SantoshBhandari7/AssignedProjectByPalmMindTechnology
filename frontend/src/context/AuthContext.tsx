import { createContext, useContext, useState, type ReactNode } from "react";

import { apiRequest } from "../services/api";
import type { AuthResponse, User } from "../types";

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const normalizeUser = (user: User): User => ({
  ...user,
  id: user.id || user._id || "",
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("user");

    if (!saved) return null;

    try {
      return normalizeUser(JSON.parse(saved) as User);
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );

  const saveAuth = (data: AuthResponse) => {
    const normalized = normalizeUser(data.data);

    setUser(normalized);
    setToken(data.access_token);

    localStorage.setItem("user", JSON.stringify(normalized));
    localStorage.setItem("token", data.access_token);
  };

  // LOGIN
  const login = async (email: string, password: string) => {
    const data = await apiRequest<AuthResponse>("/auth/login", "POST", {
      email,
      password,
    });

    saveAuth(data);
  };

  // REGISTER
  const register = async (name: string, email: string, password: string) => {
    await apiRequest<User>("/auth/register", "POST", { name, email, password });
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
