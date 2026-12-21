import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import type { Product } from '../types/product';
import {
  formatCategoryLabel,
  formatDiscountBadge,
  formatPrice,
  getOriginalPrice,
} from '../utils/productFilters';
import { getLocalizedDescription } from '../utils/productTranslations';
import { CartIcon, StarSigilIcon } from './GothicIcons';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const quantityInCart = useCartStore(
    (state) =>
      state.items.find((item) => item.product.id === product.id)?.quantity ?? 0,
  );

  const originalPrice = getOriginalPrice(
    product.price,
    product.discountPercentage,
  );
  const discountBadge = formatDiscountBadge(product.discountPercentage);
  const isInStock = product.stock > 0;
  const detailPath = `/products/${product.id}`;

  return (
    <article className="relic-card">
      <Link to={detailPath} className="relic-card__arch" aria-label={product.title}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="relic-card__image"
          loading="lazy"
        />
        {discountBadge !== null && (
          <span className="wax-seal">{discountBadge}</span>
        )}
        <span
          className={`stock-tag ${isInStock ? 'stock-tag--in' : 'stock-tag--out'}`}
        >
          {isInStock ? `В наличии · ${product.stock}` : 'Нет в наличии'}
        </span>
      </Link>

      <div className="relic-card__body">
        <div className="relic-card__meta">
          <span className="relic-card__category">
            {formatCategoryLabel(product.category)}
          </span>
          {product.brand && (
            <span className="relic-card__brand">{product.brand}</span>
          )}
        </div>

        <h2 className="relic-card__title">
          <Link to={detailPath} className="relic-card__title-link">
            {product.title}
          </Link>
        </h2>

        <p className="relic-card__description">
          {getLocalizedDescription(product)}
        </p>

        <div className="relic-card__footer">
          <div className="relic-card__pricing">
            <span className="relic-card__price">
              {formatPrice(product.price)}
            </span>
            {originalPrice !== null && (
              <span className="relic-card__old-price">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>

          <div className="relic-card__rating" title={`Рейтинг: ${product.rating}`}>
            <StarSigilIcon width={14} height={14} />
            <span>{product.rating.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="button"
          className={`gothic-btn relic-card__cart-btn ${
            quantityInCart > 0 ? 'gothic-btn--crimson' : 'gothic-btn--gold'
          }`}
          onClick={() => addItem(product)}
        >
          <CartIcon width={15} height={15} />
          <span>
            {quantityInCart > 0
              ? `В корзине (${quantityInCart}) · +1`
              : 'В корзину'}
          </span>
        </button>
      </div>
    </article>
  );
}
