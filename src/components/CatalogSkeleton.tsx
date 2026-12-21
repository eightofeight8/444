interface CatalogSkeletonProps {
  count: number;
}

export function CatalogSkeleton({ count }: CatalogSkeletonProps) {
  const placeholderCount = Math.min(count, 12);

  return (
    <div
      className="relic-grid"
      aria-busy="true"
      aria-label="Загрузка каталога товаров"
    >
      {Array.from({ length: placeholderCount }, (_, index) => (
        <div key={index} className="relic-card relic-card--skeleton">
          <div className="skeleton-arch shimmer" />
          <div className="relic-card__body">
            <div className="skeleton-line skeleton-line--short shimmer" />
            <div className="skeleton-line skeleton-line--title shimmer" />
            <div className="skeleton-line shimmer" />
            <div className="skeleton-line skeleton-line--medium shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
