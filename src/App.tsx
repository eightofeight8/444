import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { FloatingCartButton } from './components/FloatingCartButton';
import { Header } from './components/Header';
import { CatalogPage } from './pages/CatalogPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

export function App() {
  return (
    <BrowserRouter>
      <div className="gothic-shell">
        <Header />
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <footer className="gothic-footer">
          <span>NOCTURNE RELIQUARY</span>
          <span aria-hidden="true">❖</span>
          <span>Готический каталог товаров</span>
        </footer>
        <FloatingCartButton />
        <CartDrawer />
      </div>
    </BrowserRouter>
  );
}

export default App;
