"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DELIVERY_FEE_UZS } from "@/lib/format";

export interface CartItem {
  key: string;
  productSlug: string;
  productName: string;
  imageUrl: string;
  sizeLabel: string;
  volumeLabel: string;
  addons: string[];
  unitPriceUzs: number;
  quantity: number;
}

export type FulfillmentMode = "pickup" | "delivery";

interface CartContextValue {
  items: CartItem[];
  fulfillmentMode: FulfillmentMode;
  selectedBranch: string;
  totalCount: number;
  subtotalUzs: number;
  deliveryFeeUzs: number;
  grandTotalUzs: number;
  setFulfillmentMode: (mode: FulfillmentMode) => void;
  setSelectedBranch: (branch: string) => void;
  addItem: (item: Omit<CartItem, "key">) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "costa_uz_cart_v1";

const DEFAULT_ITEMS: CartItem[] = [
  {
    key: "flat-white|Oʻrta|Suli suti (Oat milk)",
    productSlug: "flat-white",
    productName: "Flat White",
    imageUrl: "/images/flat-white.png",
    sizeLabel: "Oʻrta (350 ml)",
    volumeLabel: "350 ml",
    addons: ["Suli suti (Oat milk)"],
    unitPriceUzs: 40000,
    quantity: 1,
  },
  {
    key: "butter-croissant|1 dona|",
    productSlug: "butter-croissant",
    productName: "Sariyogʻli Kruassan",
    imageUrl: "/images/butter-croissant.png",
    sizeLabel: "1 dona",
    volumeLabel: "1 dona",
    addons: [],
    unitPriceUzs: 22000,
    quantity: 1,
  },
];

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(DEFAULT_ITEMS);
  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>("pickup");
  const [selectedBranch, setSelectedBranch] = useState<string>("Markaziy Kafe (Namuna)");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.items)) setItems(parsed.items);
          if (
            parsed.fulfillmentMode === "pickup" ||
            parsed.fulfillmentMode === "delivery"
          ) {
            setFulfillmentMode(parsed.fulfillmentMode);
          }
          if (typeof parsed.selectedBranch === "string" && parsed.selectedBranch) {
            setSelectedBranch(parsed.selectedBranch);
          }
        }
      } catch {
        // ignore storage errors
      } finally {
        if (active) setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ items, fulfillmentMode, selectedBranch })
      );
    } catch {
      // ignore storage errors
    }
  }, [items, fulfillmentMode, selectedBranch, hydrated]);

  const addItem = (newItem: Omit<CartItem, "key">) => {
    const sortedAddons = [...newItem.addons].sort();
    const key = `${newItem.productSlug}|${newItem.sizeLabel}|${sortedAddons.join(",")}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + newItem.quantity } : i
        );
      }
      return [...prev, { ...newItem, key }];
    });
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => {
    setItems([]);
  };

  const value = useMemo(() => {
    const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotalUzs = items.reduce(
      (acc, item) => acc + item.unitPriceUzs * item.quantity,
      0
    );
    const deliveryFeeUzs =
      fulfillmentMode === "delivery" && items.length > 0 ? DELIVERY_FEE_UZS : 0;
    const grandTotalUzs = subtotalUzs + deliveryFeeUzs;

    return {
      items,
      fulfillmentMode,
      selectedBranch,
      totalCount,
      subtotalUzs,
      deliveryFeeUzs,
      grandTotalUzs,
      setFulfillmentMode,
      setSelectedBranch,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, fulfillmentMode, selectedBranch]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
