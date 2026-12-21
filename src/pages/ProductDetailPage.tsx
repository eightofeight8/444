import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ErrorBanner } from '../components/ErrorBanner';
import {
  ArrowLeftIcon,
  CartIcon,
  StarSigilIcon,
} from '../components/GothicIcons';
import { useCartStore } from '../store/useCartStore';
import { useProductStore } from '../store/useProductStore';
import {
  formatCategoryLabel,
  formatDiscountBadge,
  formatPrice,
  getOriginalPrice,
} from '../utils/productFilters';
import { getLocalizedDescription } from '../utils/productTranslations';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const numericId = Number(id);
  const isValidId = Number.isInteger(numericId) && numericId > 0;

  const product = useProductStore((state) => state.selectedProduct);
  const isDetailLoading = useProductStore((state) => state.isDetailLoading);
  const detailError = useProductStore((state) => state.detailError);
  const loadProductById = useProductStore((state) => state.loadProductById);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const quantityInCart = useCartStore((state) =>
    product
      ? (state.items.find((item) => item.product.id === product.id)?.quantity ??
        0)
      : 0,
  );

  const [gallerySelection, setGallerySelection] = useState<{
    productId: number;
    index: number;
  }>({ productId: -1, index: 0 });

  useEffect(() => {
    if (isValidId) {
      void loadProductById(numericId);
    }
  }, [isValidId, numericId, loadProductById]);

  if (!isValidId) {
    return (
      <main className="detail-page">
        <div className="empty-vault">
          <h1 className="empty-vault__title">Некорректный идентификатор</h1>
          <p className="empty-vault__text">
            Запрошенный артефакт не существует в каталоге.
          </p>
          <Link to="/" className="gothic-btn gothic-btn--gold">
            <ArrowLeftIcon width={16} height={16} />
            <span>Вернуться в каталог</span>
          </Link>
        </div>
      </main>
    );
  }

  if (isDetailLoading && (!product || product.id !== numericId)) {
    return (
      <main className="detail-page">
        <div className="detail-dossier detail-dossier--skeleton" aria-busy="true">
          <div className="skeleton-arch shimmer" />
          <div className="detail-dossier__info">
            <div className="skeleton-line skeleton-line--short shimmer" />
            <div className="skeleton-line skeleton-line--title shimmer" />
            <div className="skeleton-line shimmer" />
            <div className="skeleton-line shimmer" />
            <div className="skeleton-line skeleton-line--medium shimmer" />
          </div>
        </div>
      </main>
    );
  }

  if (detailError !== null) {
    return (
      <main className="detail-page">
        <ErrorBanner
          message={detailError}
          onRetry={() => void loadProductById(numericId)}
        />
      </main>
    );
  }

  if (!product || product.id !== numericId) {
    return null;
  }

  const gallery =
    product.images.length > 0 ? product.images : [product.thumbnail];
  const activeIndex =
    gallerySelection.productId === product.id ? gallerySelection.index : 0;
  const activeImage = gallery[activeIndex] ?? product.thumbnail;

  const originalPrice = getOriginalPrice(
    product.price,
    product.discountPercentage,
  );
  const discountBadge = formatDiscountBadge(product.discountPercentage);
  const isInStock = product.stock > 0;

  return (
    <main className="detail-page">
      <nav className="breadcrumbs" aria-label="Навигация">
        <Link to="/" className="breadcrumbs__link">
          <ArrowLeftIcon width={15} height={15} />
          <span>Все артефакты</span>
        </Link>
        <span className="breadcrumbs__sep" aria-hidden="true">
          /
        </span>
        <span className="breadcrumbs__current">{product.title}</span>
      </nav>

      <article className="detail-dossier">
        <div className="detail-gallery">
          <div className="detail-gallery__stage">
            <img
              src={activeImage}
              alt={product.title}
              className="detail-gallery__image"
            />
            {discountBadge !== null && (
              <span className="wax-seal">{discountBadge}</span>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="detail-gallery__thumbs" role="list">
              {gallery.map((imgUrl, index) => (
                <button
                  key={`${imgUrl}-${index}`}
                  type="button"
                  className={`thumb-frame ${index === activeIndex ? 'thumb-frame--active' : ''}`}
                  onClick={() =>
                    setGallerySelection({ productId: product.id, index })
                  }
                  aria-label={`Изображение ${index + 1} из ${gallery.length}`}
                  aria-pressed={index === activeIndex}
                >
                  <img src={imgUrl} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-dossier__info">
          <div className="detail-dossier__badges">
            <span className="relic-card__category">
              {formatCategoryLabel(product.category)}
            </span>
            {product.brand && (
              <span className="detail-brand">Бренд: {product.brand}</span>
            )}
          </div>

          <h1 className="detail-dossier__title">{product.title}</h1>

          <div className="detail-dossier__stats">
            <div className="relic-card__rating">
              <StarSigilIcon width={16} height={16} />
              <span>{product.rating.toFixed(2)} / 5.00</span>
            </div>
            <span
              className={`stock-pill ${isInStock ? 'stock-pill--in' : 'stock-pill--out'}`}
            >
              {isInStock
                ? `В наличии (${product.stock} шт.)`
                : 'Временно отсутствует'}
            </span>
          </div>

          <div className="detail-dossier__price-box">
            <span className="detail-dossier__price">
              {formatPrice(product.price)}
            </span>
            {originalPrice !== null && (
              <span className="detail-dossier__old-price">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>

          <div className="gothic-divider" aria-hidden="true">
            <span />
            <em>❖</em>
            <span />
          </div>

          <div className="detail-dossier__description">
            <h2>Описание</h2>
            <p>{getLocalizedDescription(product)}</p>
          </div>

          <dl className="detail-specs">
            <div className="detail-specs__row">
              <dt>Артикул (ID)</dt>
              <dd>#{product.id}</dd>
            </div>
            <div className="detail-specs__row">
              <dt>Категория</dt>
              <dd>{formatCategoryLabel(product.category)}</dd>
            </div>
            <div className="detail-specs__row">
              <dt>Бренд</dt>
              <dd>{product.brand ?? 'Не указан'}</dd>
            </div>
            <div className="detail-specs__row">
              <dt>Скидка</dt>
              <dd>{product.discountPercentage.toFixed(1)}%</dd>
            </div>
          </dl>

          <div className="detail-dossier__actions">
            <button
              type="button"
              className="gothic-btn gothic-btn--gold"
              onClick={() => addItem(product)}
            >
              <CartIcon width={16} height={16} />
              <span>
                {quantityInCart > 0
                  ? `Добавить ещё (в корзине: ${quantityInCart})`
                  : 'Добавить в корзину'}
              </span>
            </button>

            {quantityInCart > 0 && (
              <button
                type="button"
                className="gothic-btn gothic-btn--crimson"
                onClick={openCart}
              >
                <span>Открыть корзину</span>
              </button>
            )}

            <Link to="/" className="gothic-btn gothic-btn--ghost">
              <ArrowLeftIcon width={16} height={16} />
              <span>Назад в каталог</span>
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
