import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "../data/products";

interface CartLine {
  product: Product;
  quantity: number;
}

interface StoreContextValue {
  cart: CartLine[];
  cartCount: number;
  cartTotal: number;
  darkMode: boolean;
  addToCart: (product: Product) => void;
  updateQuantity: (name: string, quantity: number) => void;
  removeFromCart: (name: string) => void;
  setDarkMode: (enabled: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [darkMode, setDarkModeState] = useState(() => localStorage.getItem("anti-theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("anti-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const value = useMemo(() => ({
    cart,
    cartCount: cart.reduce((sum, line) => sum + line.quantity, 0),
    cartTotal: cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    darkMode,
    addToCart: (product: Product) => setCart((current) => {
      const existing = current.find((line) => line.product.name === product.name);
      if (existing) return current.map((line) => line.product.name === product.name ? { ...line, quantity: line.quantity + 1 } : line);
      return [...current, { product, quantity: 1 }];
    }),
    updateQuantity: (name: string, quantity: number) => setCart((current) => quantity < 1 ? current.filter((line) => line.product.name !== name) : current.map((line) => line.product.name === name ? { ...line, quantity } : line)),
    removeFromCart: (name: string) => setCart((current) => current.filter((line) => line.product.name !== name)),
    setDarkMode: setDarkModeState,
  }), [cart, darkMode]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
