import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { addToCart, cartCount, cartTotal, setQuantity, type CartItem, type CartProduct } from "@/lib/cart";

const STORAGE_KEY = "le-amizh-cart";

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  add: (product: CartProduct, quantity?: number) => void;
  setQty: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Read after mount: the server cannot see the visitor's saved cart.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch {
      // A broken saved cart starts empty.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  const add = useCallback(
    (product: CartProduct, quantity = 1) => setItems((prev) => addToCart(prev, product, quantity)),
    [],
  );
  const setQty = useCallback(
    (productId: string, quantity: number) => setItems((prev) => setQuantity(prev, productId, quantity)),
    [],
  );
  const remove = useCallback(
    (productId: string) => setItems((prev) => prev.filter((i) => i.productId !== productId)),
    [],
  );
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ items, count: cartCount(items), total: cartTotal(items), add, setQty, remove, clear }),
    [items, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
