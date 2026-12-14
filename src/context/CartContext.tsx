import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem, Product } from '@/types';
import { effectivePrice, products as catalog } from '@/data/products';

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  toast: string | null;
  showInCart: (productId: number) => boolean;
  lastOrder: { folio: string; total: number; email: string; name: string } | null;
  placeOrder: (customer: { name: string; email: string }) => string;
  clearOrder: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'biosalud-cart-v1';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: number; quantity: number }[];
    return parsed
      .map((entry) => {
        const product = catalog.find((p) => p.id === entry.id);
        return product ? { product, quantity: entry.quantity } : null;
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [toast, setToast] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<CartContextValue['lastOrder']>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items.map((i) => ({ id: i.product.id, quantity: i.quantity })))
      );
    } catch {
      // storage unavailable; cart stays in memory
    }
  }, [items]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => setToast(null), 2200);
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock) }
              : i
          );
        }
        return [...prev, { product, quantity: Math.min(quantity, product.stock) }];
      });
      showToast(`${product.name} se agregó al carrito`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId
          ? { ...i, quantity: Math.max(1, Math.min(quantity, i.product.stock)) }
          : i
      )
    );
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const showInCart = useCallback(
    (productId: number) => items.some((i) => i.product.id === productId),
    [items]
  );

  const placeOrder = useCallback(
    (customer: { name: string; email: string }) => {
      const subtotal = items.reduce((sum, i) => sum + effectivePrice(i.product) * i.quantity, 0);
      const total = subtotal * 1.16;
      const folio = `BS-${Date.now().toString(36).toUpperCase()}`;
      setLastOrder({ folio, total, email: customer.email, name: customer.name });
      setItems([]);
      return folio;
    },
    [items]
  );

  const clearOrder = useCallback(() => setLastOrder(null), []);

  const count = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + effectivePrice(i.product) * i.quantity, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    count,
    subtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toast,
    showInCart,
    lastOrder,
    placeOrder,
    clearOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
