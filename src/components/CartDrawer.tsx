import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  getCartTotalCount,
  getCartTotalPrice,
  useCartStore,
} from '../store/useCartStore';
import { formatCategoryLabel, formatPrice } from '../utils/productFilters';
import {
  CartIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from './GothicIcons';

export function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) {
    return null;
  }

  const totalCount = getCartTotalCount(items);
  const totalPrice = getCartTotalPrice(items);

  return (
    <div
      className="cart-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeCart();
        }
      }}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Корзина товаров"
      >
        <div className="cart-drawer__header">
          <div className="cart-drawer__heading">
            <CartIcon width={20} height={20} />
            <h2>Корзина ({totalCount})</h2>
          </div>
          <button
            type="button"
            className="cart-drawer__close"
            onClick={closeCart}
            aria-label="Закрыть корзину"
          >
            <CloseIcon width={18} height={18} />
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p className="cart-empty__sigil" aria-hidden="true">
                ✦ ❖ ✦
              </p>
              <p className="cart-empty__title">Корзина пока пуста</p>
              <p className="cart-empty__text">
                Добавьте понравившиеся товары из каталога, чтобы они сохранились
                в вашем списке.
              </p>
            </div>
          ) : (
            <ul className="cart-list">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="cart-item">
                  <Link
                    to={`/products/${product.id}`}
                    className="cart-item__thumb"
                    onClick={closeCart}
                  >
                    <img src={product.thumbnail} alt={product.title} />
                  </Link>

                  <div className="cart-item__details">
                    <span className="cart-item__category">
                      {formatCategoryLabel(product.category)}
                    </span>
                    <Link
                      to={`/products/${product.id}`}
                      className="cart-item__title"
                      onClick={closeCart}
                    >
                      {product.title}
                    </Link>
                    <div className="cart-item__price-row">
                      <span className="cart-item__price">
                        {formatPrice(product.price * quantity)}
                      </span>
                      {quantity > 1 && (
                        <span className="cart-item__unit-price">
                          {formatPrice(product.price)} × {quantity}
                        </span>
                      )}
                    </div>

                    <div className="cart-item__controls">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          className="qty-stepper__btn"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label={`Уменьшить количество ${product.title}`}
                        >
                          <MinusIcon width={12} height={12} />
                        </button>
                        <span className="qty-stepper__value">{quantity}</span>
                        <button
                          type="button"
                          className="qty-stepper__btn"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label={`Увеличить количество ${product.title}`}
                        >
                          <PlusIcon width={12} height={12} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Удалить ${product.title} из корзины`}
                      >
                        <TrashIcon width={15} height={15} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-summary">
              <span className="cart-summary__label">Итого ({totalCount} шт.)</span>
              <span className="cart-summary__total">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <div className="cart-drawer__actions">
              <button
                type="button"
                className="gothic-btn gothic-btn--subtle"
                onClick={clearCart}
              >
                Очистить
              </button>
              <button
                type="button"
                className="gothic-btn gothic-btn--gold"
                onClick={closeCart}
              >
                Продолжить просмотр
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
