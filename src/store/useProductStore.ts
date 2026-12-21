import axios from 'axios';
import { create } from 'zustand';
import {
  extractApiErrorMessage,
  fetchProductById,
  fetchProducts,
} from '../api/productsApi';
import type { Product, ProductLimit, SortOption } from '../types/product';

interface ProductStoreState {
  products: Product[];
  total: number;
  limit: ProductLimit;
  isLoading: boolean;
  error: string | null;

  searchQuery: string;
  selectedCategory: string;
  inStockOnly: boolean;
  sortBy: SortOption;

  selectedProduct: Product | null;
  isDetailLoading: boolean;
  detailError: string | null;

  loadProducts: (limitOverride?: ProductLimit) => Promise<void>;
  loadProductById: (id: number) => Promise<void>;
  setLimit: (limit: ProductLimit) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  setInStockOnly: (inStockOnly: boolean) => void;
  setSortBy: (sortBy: SortOption) => void;
  resetFilters: () => void;
}

let productsAbortController: AbortController | null = null;
let detailAbortController: AbortController | null = null;

export const useProductStore = create<ProductStoreState>((set, get) => ({
  products: [],
  total: 0,
  limit: 12,
  isLoading: false,
  error: null,

  searchQuery: '',
  selectedCategory: 'all',
  inStockOnly: false,
  sortBy: 'default',

  selectedProduct: null,
  isDetailLoading: false,
  detailError: null,

  loadProducts: async (limitOverride) => {
    const targetLimit = limitOverride ?? get().limit;

    if (productsAbortController) {
      productsAbortController.abort();
    }
    const controller = new AbortController();
    productsAbortController = controller;

    set({
      isLoading: true,
      error: null,
      limit: targetLimit,
    });

    try {
      const data = await fetchProducts(targetLimit, controller.signal);
      if (productsAbortController !== controller) {
        return;
      }

      const currentCategory = get().selectedCategory;
      const availableCategories = new Set(
        data.products.map((item) => item.category),
      );
      const nextCategory =
        currentCategory !== 'all' && !availableCategories.has(currentCategory)
          ? 'all'
          : currentCategory;

      set({
        products: data.products,
        total: data.total,
        isLoading: false,
        error: null,
        selectedCategory: nextCategory,
      });
    } catch (err: unknown) {
      if (axios.isCancel(err) || controller.signal.aborted) {
        return;
      }
      if (productsAbortController !== controller) {
        return;
      }
      set({
        isLoading: false,
        error: extractApiErrorMessage(err),
      });
    }
  },

  loadProductById: async (id) => {
    const existing = get().products.find((item) => item.id === id) ?? null;

    if (detailAbortController) {
      detailAbortController.abort();
    }
    const controller = new AbortController();
    detailAbortController = controller;

    set({
      selectedProduct: existing,
      isDetailLoading: existing === null,
      detailError: null,
    });

    if (existing !== null) {
      return;
    }

    try {
      const product = await fetchProductById(id, controller.signal);
      if (detailAbortController !== controller) {
        return;
      }
      set({
        selectedProduct: product,
        isDetailLoading: false,
        detailError: null,
      });
    } catch (err: unknown) {
      if (axios.isCancel(err) || controller.signal.aborted) {
        return;
      }
      if (detailAbortController !== controller) {
        return;
      }
      set({
        isDetailLoading: false,
        detailError: extractApiErrorMessage(err),
      });
    }
  },

  setLimit: (limit) => {
    if (limit === get().limit && get().products.length > 0 && !get().error) {
      return;
    }
    void get().loadProducts(limit);
  },

  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setInStockOnly: (inStockOnly) => set({ inStockOnly }),
  setSortBy: (sortBy) => set({ sortBy }),

  resetFilters: () =>
    set({
      searchQuery: '',
      selectedCategory: 'all',
      inStockOnly: false,
      sortBy: 'default',
    }),
}));
