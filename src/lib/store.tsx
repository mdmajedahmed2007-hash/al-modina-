"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
export type CartItem = { slug: string; qty: number };
type Ctx = { cart: CartItem[]; wish: string[]; drawer: boolean; setDrawer: (b: boolean) => void; add: (s: string) => void; remove: (s: string) => void; setQty: (s: string, q: number) => void; toggleWish: (s: string) => void; clear: () => void };
const C = createContext<Ctx>(null as any);
export const useStore = () => useContext(C);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wish, setWish] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);
  useEffect(() => { try { setCart(JSON.parse(localStorage.getItem("am-cart") || "[]")); setWish(JSON.parse(localStorage.getItem("am-wish") || "[]")); } catch {} }, []);
  useEffect(() => { localStorage.setItem("am-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("am-wish", JSON.stringify(wish)); }, [wish]);
  const add = (s: string) => { setCart((c) => { const f = c.find((i) => i.slug === s); return f ? c.map((i) => i.slug === s ? { ...i, qty: i.qty + 1 } : i) : [...c, { slug: s, qty: 1 }]; }); setDrawer(true); };
  const remove = (s: string) => setCart((c) => c.filter((i) => i.slug !== s));
  const setQty = (s: string, q: number) => setCart((c) => q < 1 ? c.filter((i) => i.slug !== s) : c.map((i) => i.slug === s ? { ...i, qty: q } : i));
  const toggleWish = (s: string) => setWish((w) => w.includes(s) ? w.filter((x) => x !== s) : [...w, s]);
  const clear = () => setCart([]);
  return <C.Provider value={{ cart, wish, drawer, setDrawer, add, remove, setQty, toggleWish, clear }}>{children}</C.Provider>;
}
export type Order = { ref: string; name: string; phone: string; address: string; items: { slug: string; qty: number }[]; total: number; date: string };
export function saveOrder(o: Order) { const all: Order[] = JSON.parse(localStorage.getItem("am-orders") || "[]"); all.push(o); localStorage.setItem("am-orders", JSON.stringify(all)); }
export function findOrder(ref: string): Order | undefined { try { return (JSON.parse(localStorage.getItem("am-orders") || "[]") as Order[]).find((o) => o.ref.toLowerCase() === ref.trim().toLowerCase()); } catch { return undefined; } }
