import type { Product, SortOption } from '../types/product';
import { getLocalizedDescription } from './productTranslations';

export interface FilterCriteria {
  searchQuery: string;
  selectedCategory: string;
  inStockOnly: boolean;
  sortBy: SortOption;
}

export function getUniqueCategories(products: Product[]): string[] {
  const categories = new Set<string>();
  for (const product of products) {
    if (product.category) {
      categories.add(product.category);
    }
  }
  return Array.from(categories).sort((a, b) => a.localeCompare(b));
}

export function filterAndSortProducts(
  products: Product[],
  criteria: FilterCriteria,
): Product[] {
  const normalizedQuery = criteria.searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (
      criteria.selectedCategory !== 'all' &&
      product.category !== criteria.selectedCategory
    ) {
      return false;
    }

    if (criteria.inStockOnly && product.stock <= 0) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const haystack = [
        product.title,
        product.brand ?? '',
        product.category,
        product.description,
        getLocalizedDescription(product),
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  if (criteria.sortBy === 'default') {
    return filtered;
  }

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (criteria.sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating-desc':
        return b.rating - a.rating;
      case 'title-asc':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  return sorted;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function getOriginalPrice(
  price: number,
  discountPercentage: number,
): number | null {
  if (discountPercentage <= 0 || discountPercentage >= 100) {
    return null;
  }
  return price / (1 - discountPercentage / 100);
}

export function formatCategoryLabel(category: string): string {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function formatDiscountBadge(discountPercentage: number): string | null {
  if (discountPercentage <= 0) {
    return null;
  }
  const formatted =
    discountPercentage < 1
      ? discountPercentage.toFixed(1)
      : String(Math.round(discountPercentage));
  return `−${formatted}%`;
}
