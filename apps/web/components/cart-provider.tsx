"use client";
import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

type Ctx = { count: number; setCount: (n: number) => void; refresh: () => Promise<void> };
const CartContext = createContext<Ctx>({ count: 0, setCount: () => {}, refresh: async () => {} });

export function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const refresh = useCallback(async () => {
    const res = await fetch("/api/cart");
    const data = await res.json();
    setCount(data.count);
  }, []);
  return <CartContext.Provider value={{ count, setCount, refresh }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
