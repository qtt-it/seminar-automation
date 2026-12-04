"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { api } from "@/lib/api";

export type SessionUser = { username: string; name: string; email: string; phone: string; role: "customer" | "admin" };
type Ctx = {
  user: SessionUser | null;
  ready: boolean; // false until the first /api/me call has answered
  cartCount: number;
  setUser: (u: SessionUser | null) => void;
  setCartCount: (n: number) => void;
  refresh: () => Promise<void>;
};

const SessionContext = createContext<Ctx>({ user: null, ready: false, cartCount: 0, setUser: () => {}, setCartCount: () => {}, refresh: async () => {} });

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const refresh = useCallback(async () => {
    const { user } = await api<{ user: SessionUser | null }>("/api/me");
    setUser(user);
    if (user) {
      const cart = await api<{ count: number }>("/api/cart").catch(() => ({ count: 0 }));
      setCartCount(cart.count);
    } else {
      setCartCount(0);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    refresh().catch(() => setReady(true));
  }, [refresh]);

  return <SessionContext.Provider value={{ user, ready, cartCount, setUser, setCartCount, refresh }}>{children}</SessionContext.Provider>;
}

export const useSession = () => useContext(SessionContext);
