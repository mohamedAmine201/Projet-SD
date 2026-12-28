import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CartItem, Product } from "../types";

interface Cart {
  items: CartItem[]; count: number; total: number; open: boolean;
  setOpen(v: boolean): void;
  add(p: Product): void;
  setQty(id: number, q: number): void;
  clear(): void;
}
const Ctx = createContext<Cart>(null!);
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem("cart") ?? "[]"); } catch { return []; }
  });
  const [open, setOpen] = useState(false);
  useEffect(() => localStorage.setItem("cart", JSON.stringify(items)), [items]);

  const add = (p: Product) => { setOpen(true); setItems((list) =>
    list.some((i) => i.product.id === p.id)
      ? list.map((i) => i.product.id === p.id ? { ...i, quantity: i.quantity + 1 } : i)
      : [...list, { product: p, quantity: 1 }]); };
  const setQty = (id: number, q: number) => setItems((list) =>
    q < 1 ? list.filter((i) => i.product.id !== id)
          : list.map((i) => i.product.id === id ? { ...i, quantity: q } : i));
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + i.quantity * i.product.price, 0);

  return <Ctx.Provider value={{ items, count, total, open, setOpen, add, setQty, clear: () => setItems([]) }}>{children}</Ctx.Provider>;
}
