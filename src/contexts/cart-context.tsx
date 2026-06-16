"use client";

import { createContext, useEffect, useEffectEvent, useState } from "react";
import { apiRequest } from "@/lib/api";
import { CartResponse } from "@/types";
import { useAuth } from "@/hooks/use-auth";

interface CartContextValue {
  cart: CartResponse;
  isLoading: boolean;
  refreshCart: () => Promise<void>;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  updateItem: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearLocalCart: () => void;
}

const emptyCart: CartResponse = {
  totalItems: 0,
  subtotal: 0,
  items: [],
};

export const CartContext = createContext<CartContextValue | undefined>(
  undefined,
);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { token } = useAuth();
  const [cart, setCart] = useState<CartResponse>(emptyCart);
  const [isLoading, setIsLoading] = useState(false);

  async function refreshCart() {
    if (!token) {
      setCart(emptyCart);
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiRequest<CartResponse>("/cart", {}, token);
      setCart(response);
    } finally {
      setIsLoading(false);
    }
  }

  const syncCartOnAuthChange = useEffectEvent(() => {
    void refreshCart();
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      syncCartOnAuthChange();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [token]);

  async function addToCart(productId: string, quantity: number) {
    if (!token) {
      throw new Error("Please login to add items to your cart.");
    }

    const response = await apiRequest<CartResponse>(
      "/cart",
      {
        method: "POST",
        body: JSON.stringify({ productId, quantity }),
      },
      token,
    );

    setCart(response);
  }

  async function updateItem(itemId: string, quantity: number) {
    if (!token) {
      return;
    }

    const response = await apiRequest<CartResponse>(
      `/cart/${itemId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ quantity }),
      },
      token,
    );

    setCart(response);
  }

  async function removeItem(itemId: string) {
    if (!token) {
      return;
    }

    const response = await apiRequest<CartResponse>(
      `/cart/${itemId}`,
      {
        method: "DELETE",
      },
      token,
    );

    setCart(response);
  }

  function clearLocalCart() {
    setCart(emptyCart);
  }

  const value = {
    cart,
    isLoading,
    refreshCart,
    addToCart,
    updateItem,
    removeItem,
    clearLocalCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
