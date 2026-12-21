import axios from 'axios';
import type { Product, ProductLimit, ProductsResponse } from '../types/product';

const BASE_URL = 'https://dummyjson.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 12000,
  headers: {
    Accept: 'application/json',
  },
});

export function extractApiErrorMessage(error: unknown): string {
  if (axios.isCancel(error)) {
    return 'Запрос был отменён.';
  }

  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'Превышено время ожидания ответа от сервера.';
    }
    if (!error.response) {
      return 'Сетевая ошибка: не удалось связаться с сервером. Проверьте подключение к интернету.';
    }
    const status = error.response.status;
    if (status === 404) {
      return 'Запрошенный ресурс не найден (404).';
    }
    if (status >= 500) {
      return `Ошибка сервера (${status}). Попробуйте повторить позже.`;
    }
    return `Ошибка запроса (${status}): ${error.message}`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Произошла неизвестная ошибка при загрузке данных.';
}

export async function fetchProducts(
  limit: ProductLimit,
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const response = await apiClient.get<ProductsResponse>('/products', {
    params: { limit },
    signal,
  });
  return response.data;
}

export async function fetchProductById(
  id: number,
  signal?: AbortSignal,
): Promise<Product> {
  const response = await apiClient.get<Product>(`/products/${id}`, {
    signal,
  });
  return response.data;
}
