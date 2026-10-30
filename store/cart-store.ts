"use client";

import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  type StateStorage,
} from "zustand/middleware";

import { isProductSnapshot } from "@/lib/product/utils";
import { toPositiveInteger } from "@/lib/utils";
import { CartItem } from "@/types/cart.type";

type PersistedCartState = {
  items: CartItem[];
};

type CartStore = {
  items: CartItem[];
  hasHydrated: boolean;
  addItem: (product: CartItem) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  incrementQuantity: (productId: string) => void;
  decrementQuantity: (productId: string) => void;
  clearCart: () => void;
};

const CART_STORAGE_KEY = "exclusive-cart";

const safeStorage: StateStorage = {
  getItem(name) {
    try {
      return typeof window === "undefined"
        ? null
        : window.localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem(name, value) {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(name, value);
      }
    } catch {
      // Cart state remains usable for the current session when storage is unavailable.
    }
  },
  removeItem(name) {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(name);
      }
    } catch {
      // Ignore storage errors; in-memory state is still cleared.
    }
  },
};

function sanitizeCartItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const itemsById = new Map<string, CartItem>();

  for (const candidate of value) {
    if (typeof candidate !== "object" || candidate === null) {
      continue;
    }

    const item = candidate as Partial<CartItem>;
    const quantity = toPositiveInteger(item.quantity as number);

    if (!quantity || !isProductSnapshot(item.product)) {
      continue;
    }

    const existing = itemsById.get(item.product.id);
    const combinedQuantity = existing
      ? toPositiveInteger(existing.quantity + quantity)
      : quantity;

    if (combinedQuantity) {
      itemsById.set(item.product.id, {
        product: item.product,
        quantity: combinedQuantity,
      });
    }
  }

  return [...itemsById.values()];
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,
      addItem: ({ product, quantity = 1 }) => {
        const safeQuantity = toPositiveInteger(quantity);

        if (!safeQuantity || !isProductSnapshot(product)) {
          return;
        }

        set((state) => {
          const existing = state.items.find(
            (item) => item.product.id === product.id,
          );

          if (!existing) {
            return { items: [...state.items, { product, quantity }] };
          }

          const combinedQuantity = toPositiveInteger(
            existing.quantity + safeQuantity,
          );

          if (!combinedQuantity) {
            return state;
          }

          return {
            items: state.items.map((item) =>
              item.product.id === product.id
                ? { product, quantity: combinedQuantity }
                : item,
            ),
          };
        });
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },
      setQuantity: (productId, quantity) => {
        const safeQuantity = toPositiveInteger(quantity);

        if (!safeQuantity) {
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId
              ? { ...item, quantity: safeQuantity }
              : item,
          ),
        }));
      },
      incrementQuantity: (productId) => {
        set((state) => ({
          items: state.items.map((item) => {
            if (item.product.id !== productId) {
              return item;
            }

            const quantity = toPositiveInteger(item.quantity + 1);
            return quantity ? { ...item, quantity } : item;
          }),
        }));
      },
      decrementQuantity: (productId) => {
        set((state) => ({
          items: state.items.map((item) => {
            if (item.product.id !== productId || item.quantity <= 1) {
              return item;
            }

            return {
              ...item,
              quantity: item.quantity - 1,
            };
          }),
        }));
      },
      clearCart: () => set({ items: [] }),
    }),
    {
      name: CART_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage<PersistedCartState>(() => safeStorage),
      partialize: (state) => ({ items: state.items }),
      merge: (persistedState, currentState) => {
        const persistedItems =
          typeof persistedState === "object" && persistedState !== null
            ? (persistedState as Partial<PersistedCartState>).items
            : undefined;

        return {
          ...currentState,
          items: sanitizeCartItems(persistedItems),
        };
      },
      skipHydration: true,
      onRehydrateStorage: () => () => {
        useCartStore.setState({ hasHydrated: true });
      },
    },
  ),
);

export function hydrateCartStore() {
  return useCartStore.persist.rehydrate();
}

export function selectCartItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0);
}

export function selectCartSubtotal(items: CartItem[]): number {
  return items.reduce((subtotal, item) => {
    const lineTotal = item.product.price * item.quantity;

    return Number.isFinite(lineTotal) ? subtotal + lineTotal : subtotal;
  }, 0);
}
