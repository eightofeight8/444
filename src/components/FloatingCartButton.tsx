import { useEffect, useState } from 'react';
import { getCartTotalCount, useCartStore } from '../store/useCartStore';
import { CartIcon } from './GothicIcons';

const SCROLL_THRESHOLD = 100;

export function FloatingCartButton() {
  const [isVisible, setIsVisible] = useState(false);
  const items = useCartStore((state) => state.items);
  const isOpen = useCartStore((state) => state.isOpen);
  const openCart = useCartStore((state) => state.openCart);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > SCROLL_THRESHOLD);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
    };
  }, []);

  if (!isVisible || isOpen) {
    return null;
  }

  const totalCount = getCartTotalCount(items);

  return (
    <button
      type="button"
      className="floating-cart-btn"
      onClick={openCart}
      aria-label={`Открыть корзину, товаров: ${totalCount}`}
    >
      <CartIcon width={22} height={22} />
      <span className="floating-cart-btn__badge">{totalCount}</span>
    </button>
  );
}
