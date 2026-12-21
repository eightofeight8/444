# SPEC: Каталог товаров на React (DummyJSON Products)

## 1. Goal (Цель)
Создать чистое, отзывчивое веб-приложение на React для просмотра каталога товаров из внешнего REST API (`dummyjson.com`), с клиентской фильтрацией, сортировкой, управлением состоянием и корректной обработкой сетевых ошибок.

## 2. Tech Stack & Constraints (Стек и ограничения)
Чтобы не тратить время на выбор инструментов, используй строго следующий стек:
- **Bundler / Core:** Vite + React 18+ + TypeScript
- **Routing:** `react-router-dom` (v6/v7)
- **State Management:** `zustand` (выбран из пары RTK/Zustand для минимизации бойлерплейта)
- **HTTP Client:** `axios`
- **Styling:** Vanilla CSS (CSS Modules или `src/index.css`) без тяжелых UI-фреймворков (без MUI/AntD/Tailwind, если не требуется)

### Constraints (Границы)
- Не добавлять лишние зависимости (React Query, lodash, UI-киты и т.п. не нужны).
- Инициализацию проекта (если папка пуста) выполнять неинтерактивно: `npm create vite@latest ./ -- --template react-ts`.
- Все запросы к API и работа со стором должны быть строго типизированы (без `any`).

## 3. API & Data Contract
- **Base URL:** `https://dummyjson.com`
- **Endpoint:** `GET /products`
- **Query-параметры:**
  - `limit` (number): количество возвращаемых товаров.
    - Без параметра API по умолчанию возвращает `30` товаров.
    - По умолчанию приложение запрашивает `limit=12` (`https://dummyjson.com/products?limit=12`).
    - Пользователь должен иметь возможность переключить лимит в UI (`12` / `30` / `100`), что вызывает повторный запрос с соответствующим `limit` (например, `limit=100`).

### TypeScript-типы (`src/types/product.ts`)
```ts
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export type SortOption =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'title-asc';