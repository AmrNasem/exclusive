"use client";

import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  type StateStorage,
} from "zustand/middleware";

import type { ProductCardSummary } from "@/lib/data/home";
import { isProductSnapshot } from "@/lib/product/utils";

type PersistedWishlistState = {
  items: ProductCardSummary[];
};

type WishlistStore = {
  items: ProductCardSummary[];
  hasHydrated: boolean;
  addItem: (product: ProductCardSummary) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: ProductCardSummary) => boolean;
  clearItems: () => void;
};

const WISHLIST_STORAGE_KEY = "exclusive-wishlist";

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
      // Wishlist state remains usable for the current session when storage is unavailable.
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

function sanitizeWishlistItems(value: unknown): ProductCardSummary[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const itemsById = new Map<string, ProductCardSummary>();

  for (const candidate of value) {
    if (isProductSnapshot(candidate)) {
      itemsById.set(candidate.id, candidate);
    }
  }

  return [...itemsById.values()];
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      hasHydrated: false,
      addItem: (product) => {
        if (!isProductSnapshot(product)) {
          return;
        }

        set((state) =>
          state.items.some((item) => item.id === product.id)
            ? state
            : { items: [...state.items, product] },
        );
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        }));
      },
      toggleItem: (product) => {
        if (!isProductSnapshot(product)) {
          return false;
        }

        const isSaved = get().items.some((item) => item.id === product.id);

        set((state) => ({
          items: isSaved
            ? state.items.filter((item) => item.id !== product.id)
            : [...state.items, product],
        }));

        return !isSaved;
      },
      clearItems: () => {
        set(() => ({ items: [] }));
      },
    }),
    {
      name: WISHLIST_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage<PersistedWishlistState>(() => safeStorage),
      partialize: (state) => ({ items: state.items }),
      merge: (persistedState, currentState) => {
        const persistedItems =
          typeof persistedState === "object" && persistedState !== null
            ? (persistedState as Partial<PersistedWishlistState>).items
            : undefined;

        return {
          ...currentState,
          items: sanitizeWishlistItems(persistedItems),
        };
      },
      skipHydration: true,
      onRehydrateStorage: () => () => {
        useWishlistStore.setState({ hasHydrated: true });
      },
    },
  ),
);

export function hydrateWishlistStore() {
  return useWishlistStore.persist.rehydrate();
}
