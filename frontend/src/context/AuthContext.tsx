import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, tokens } from "../api/client";
import type { RegisterData, User } from "../types";

interface Auth {
  user: User | null; loading: boolean;
  login(username: string, password: string): Promise<void>;
  register(data: RegisterData): Promise<void>;
  logout(): Promise<void>;
}
const Ctx = createContext<Auth>(null!);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(!!tokens.access);

  useEffect(() => {
    const expired = () => setUser(null);
    window.addEventListener("session-expired", expired);
    if (tokens.access)
      api<User>("/users/me/").then(setUser).catch(() => {}).finally(() => setLoading(false));
    return () => window.removeEventListener("session-expired", expired);
  }, []);

  async function login(username: string, password: string) {
    const t = await api<{ access: string; refresh: string }>("/users/login/",
      { method: "POST", body: JSON.stringify({ username, password }) }, false);
    tokens.set(t.access, t.refresh);
    setUser(await api<User>("/users/me/"));
  }
  async function register(data: RegisterData) {
    await api("/users/register/", { method: "POST", body: JSON.stringify(data) }, false);
    await login(data.username, data.password);
  }
  async function logout() {
    try {
      await api("/users/logout/", { method: "POST", body: JSON.stringify({ refresh: tokens.refresh }) });
    } catch { /* log out locally even if the server call fails */ }
    tokens.clear();
    setUser(null);
  }
  return <Ctx.Provider value={{ user, loading, login, register, logout }}>{children}</Ctx.Provider>;
}
