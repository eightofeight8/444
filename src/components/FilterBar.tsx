import type { ChangeEvent } from 'react';
import { useProductStore } from '../store/useProductStore';
import type { ProductLimit, SortOption } from '../types/product';
import { formatCategoryLabel } from '../utils/productFilters';
import { CloseIcon, SearchSigilIcon } from './GothicIcons';

interface FilterBarProps {
  categories: string[];
  filteredCount: number;
  loadedCount: number;
}

const LIMIT_OPTIONS: readonly ProductLimit[] = [12, 30, 100];

const SORT_OPTIONS: ReadonlyArray<{ value: SortOption; label: string }> = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Цена: по возрастанию' },
  { value: 'price-desc', label: 'Цена: по убыванию' },
  { value: 'rating-desc', label: 'Рейтинг: сначала высокий' },
  { value: 'title-asc', label: 'Название: A–Z' },
];

export function FilterBar({
  categories,
  filteredCount,
  loadedCount,
}: FilterBarProps) {
  const limit = useProductStore((state) => state.limit);
  const isLoading = useProductStore((state) => state.isLoading);
  const searchQuery = useProductStore((state) => state.searchQuery);
  const selectedCategory = useProductStore((state) => state.selectedCategory);
  const inStockOnly = useProductStore((state) => state.inStockOnly);
  const sortBy = useProductStore((state) => state.sortBy);

  const setLimit = useProductStore((state) => state.setLimit);
  const setSearchQuery = useProductStore((state) => state.setSearchQuery);
  const setSelectedCategory = useProductStore(
    (state) => state.setSelectedCategory,
  );
  const setInStockOnly = useProductStore((state) => state.setInStockOnly);
  const setSortBy = useProductStore((state) => state.setSortBy);
  const resetFilters = useProductStore((state) => state.resetFilters);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'all' ||
    inStockOnly ||
    sortBy !== 'default';

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(event.target.value);
  };

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSortBy(event.target.value as SortOption);
  };

  return (
    <section className="filter-chamber" aria-label="Фильтры и сортировка">
      <div className="filter-chamber__top">
        <div className="search-field">
          <SearchSigilIcon className="search-field__icon" width={18} height={18} />
          <input
            type="search"
            className="gothic-input search-field__input"
            placeholder="Поиск по названию, бренду или описанию..."
            value={searchQuery}
            onChange={handleSearchChange}
            aria-label="Поиск товаров"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              className="search-field__clear"
              onClick={() => setSearchQuery('')}
              aria-label="Очистить поиск"
            >
              <CloseIcon width={14} height={14} />
            </button>
          )}
        </div>

        <div className="filter-controls">
          <label className="gothic-field">
            <span className="gothic-field__label">Категория</span>
            <select
              className="gothic-select"
              value={selectedCategory}
              onChange={handleCategoryChange}
              aria-label="Фильтр по категории"
            >
              <option value="all">Все категории</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {formatCategoryLabel(category)}
                </option>
              ))}
            </select>
          </label>

          <label className="gothic-field">
            <span className="gothic-field__label">Сортировка</span>
            <select
              className="gothic-select"
              value={sortBy}
              onChange={handleSortChange}
              aria-label="Сортировка товаров"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="filter-chamber__bottom">
        <div className="limit-switch" role="group" aria-label="Лимит выборки API">
          <span className="limit-switch__label">Лимит выборки:</span>
          <div className="limit-switch__pills">
            {LIMIT_OPTIONS.map((option) => {
              const isActive = limit === option;
              return (
                <button
                  key={option}
                  type="button"
                  className={`limit-pill ${isActive ? 'limit-pill--active' : ''}`}
                  onClick={() => setLimit(option)}
                  aria-pressed={isActive}
                  disabled={isLoading && isActive}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="filter-meta">
          <label className="gothic-checkbox">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => setInStockOnly(event.target.checked)}
            />
            <span className="gothic-checkbox__box" aria-hidden="true" />
            <span>Только в наличии</span>
          </label>

          <span className="filter-meta__count">
            Найдено: <strong>{filteredCount}</strong> из {loadedCount}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              className="gothic-btn gothic-btn--subtle"
              onClick={resetFilters}
            >
              Сбросить
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
