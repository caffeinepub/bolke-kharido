import { type ReactNode, createContext, useContext, useState } from "react";

export interface CartEntry {
  productId: bigint;
  quantity: number;
}

interface CartContextType {
  cart: CartEntry[];
  addToCart: (productId: bigint) => void;
  removeFromCart: (productId: bigint) => void;
  clearCart: () => void;
  getQuantity: (productId: bigint) => number;
  totalItems: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartEntry[]>([]);

  const addToCart = (productId: bigint) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.productId === productId);
      if (existing)
        return prev.map((e) =>
          e.productId === productId ? { ...e, quantity: e.quantity + 1 } : e,
        );
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: bigint) =>
    setCart((prev) => prev.filter((e) => e.productId !== productId));
  const clearCart = () => setCart([]);
  const getQuantity = (productId: bigint) =>
    cart.find((e) => e.productId === productId)?.quantity ?? 0;
  const totalItems = cart.reduce((sum, e) => sum + e.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        getQuantity,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
