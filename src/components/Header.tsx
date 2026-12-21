import { Link, useLocation } from 'react-router-dom';
import { getCartTotalCount, useCartStore } from '../store/useCartStore';
import { ArrowLeftIcon, CartIcon, GothicCrestIcon } from './GothicIcons';

export function Header() {
  const location = useLocation();
  const items = useCartStore((state) => state.items);
  const openCart = useCartStore((state) => state.openCart);

  const totalCount = getCartTotalCount(items);
  const isDetailRoute = location.pathname.startsWith('/products/');

  return (
    <header className="gothic-header">
      <div className="gothic-header__inner">
        <Link to="/" className="gothic-brand">
          <span className="gothic-brand__crest">
            <GothicCrestIcon width={26} height={26} />
          </span>
          <span className="gothic-brand__text">
            <span className="gothic-brand__title">NOCTURNE</span>
            <span className="gothic-brand__subtitle">
              Архив редких артефактов
            </span>
          </span>
        </Link>

        <div className="gothic-header__actions">
          {isDetailRoute && (
            <Link to="/" className="gothic-btn gothic-btn--ghost">
              <ArrowLeftIcon width={16} height={16} />
              <span>К каталогу</span>
            </Link>
          )}

          <button
            type="button"
            className="gothic-btn gothic-btn--gold header-cart-btn"
            onClick={openCart}
            aria-label={`Открыть корзину, товаров: ${totalCount}`}
          >
            <CartIcon width={17} height={17} />
            <span>Корзина</span>
            <span className="header-cart-btn__badge">{totalCount}</span>
          </button>
        </div>
      </div>
      <div className="gothic-ornament-bar" aria-hidden="true">
        <span className="gothic-ornament-bar__line" />
        <span className="gothic-ornament-bar__sigil">❖</span>
        <span className="gothic-ornament-bar__line" />
      </div>
    </header>
  );
}
