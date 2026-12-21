import { create } from 'zustand';
import type { Product } from '../types/product';

export interface CartItem {
  product: Product;
  quantity: number;
}

const CART_STORAGE_KEY = 'nocturne_cart_v1';

function isValidProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Partial<Product>;
  return (
    typeof candidate.id === 'number' &&
    typeof candidate.title === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.price === 'number' &&
    typeof candidate.discountPercentage === 'number' &&
    typeof candidate.rating === 'number' &&
    typeof candidate.stock === 'number' &&
    typeof candidate.category === 'string' &&
    typeof candidate.thumbnail === 'string' &&
    Array.isArray(candidate.images)
  );
}

function isValidCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Partial<CartItem>;
  return (
    typeof candidate.quantity === 'number' &&
    Number.isInteger(candidate.quantity) &&
    candidate.quantity > 0 &&
    isValidProduct(candidate.product)
  );
}

function readCartFromStorage(): CartItem[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isValidCartItem);
  } catch {
    return [];
  }
}

function writeCartToStorage(items: CartItem[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private mode restrictions.
  }
}

interface CartStoreState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export const useCartStore = create<CartStoreState>((set, get) => ({
  items: readCartFromStorage(),
  isOpen: false,

  addItem: (product) => {
    const currentItems = get().items;
    const existingIndex = currentItems.findIndex(
      (item) => item.product.id === product.id,
    );

    let nextItems: CartItem[];
    if (existingIndex >= 0) {
      nextItems = currentItems.map((item, index) =>
        index === existingIndex
          ? { ...item, product, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      nextItems = [...currentItems, { product, quantity: 1 }];
    }

    writeCartToStorage(nextItems);
    set({ items: nextItems });
  },

  removeItem: (productId) => {
    const nextItems = get().items.filter(
      (item) => item.product.id !== productId,
    );
    writeCartToStorage(nextItems);
    set({ items: nextItems });
  },

  updateQuantity: (productId, quantity) => {
    const nextItems =
      quantity <= 0
        ? get().items.filter((item) => item.product.id !== productId)
        : get().items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item,
          );
    writeCartToStorage(nextItems);
    set({ items: nextItems });
  },

  clearCart: () => {
    writeCartToStorage([]);
    set({ items: [] });
  },

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
}));

export function getCartTotalCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartTotalPrice(items: CartItem[]): number {
  return items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
}
