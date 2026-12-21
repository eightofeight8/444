import { useEffect, useMemo } from 'react';
import { CatalogSkeleton } from '../components/CatalogSkeleton';
import { ErrorBanner } from '../components/ErrorBanner';
import { FilterBar } from '../components/FilterBar';
import { ProductCard } from '../components/ProductCard';
import { useProductStore } from '../store/useProductStore';
import {
  filterAndSortProducts,
  getUniqueCategories,
} from '../utils/productFilters';

export function CatalogPage() {
  const products = useProductStore((state) => state.products);
  const limit = useProductStore((state) => state.limit);
  const isLoading = useProductStore((state) => state.isLoading);
  const error = useProductStore((state) => state.error);
  const searchQuery = useProductStore((state) => state.searchQuery);
  const selectedCategory = useProductStore((state) => state.selectedCategory);
  const inStockOnly = useProductStore((state) => state.inStockOnly);
  const sortBy = useProductStore((state) => state.sortBy);

  const loadProducts = useProductStore((state) => state.loadProducts);
  const resetFilters = useProductStore((state) => state.resetFilters);

  useEffect(() => {
    if (products.length === 0 && !isLoading && error === null) {
      void loadProducts(limit);
    }
  }, [products.length, isLoading, error, limit, loadProducts]);

  const categories = useMemo(
    () => getUniqueCategories(products),
    [products],
  );

  const visibleProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        searchQuery,
        selectedCategory,
        inStockOnly,
        sortBy,
      }),
    [products, searchQuery, selectedCategory, inStockOnly, sortBy],
  );

  return (
    <main className="catalog-page">
      <section className="hero-cathedral">
        <p className="hero-cathedral__eyebrow">Коллекция редких товаров</p>
        <h1 className="hero-cathedral__title">Каталог Ночного Архива</h1>
        <p className="hero-cathedral__lead">
          Исследуйте витрину товаров в тёмной готической эстетике: мгновенная
          клиентская фильтрация, точная сортировка и управляемая глубина выборки.
        </p>
      </section>

      <FilterBar
        categories={categories}
        filteredCount={visibleProducts.length}
        loadedCount={products.length}
      />

      {error !== null && (
        <ErrorBanner message={error} onRetry={() => void loadProducts(limit)} />
      )}

      {isLoading && <CatalogSkeleton count={limit} />}

      {!isLoading && error === null && products.length > 0 && visibleProducts.length === 0 && (
        <section className="empty-vault">
          <p className="empty-vault__sigil" aria-hidden="true">
            ✦ ❖ ✦
          </p>
          <h2 className="empty-vault__title">По вашему запросу ничего не найдено</h2>
          <p className="empty-vault__text">
            Попробуйте изменить ключевые слова, выбрать другую категорию или
            увеличить лимит выборки до 30 или 100 товаров.
          </p>
          <button
            type="button"
            className="gothic-btn gothic-btn--gold"
            onClick={resetFilters}
          >
            Сбросить все фильтры
          </button>
        </section>
      )}

      {!isLoading && visibleProducts.length > 0 && (
        <section className="relic-grid" aria-label="Список товаров">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </main>
  );
}
