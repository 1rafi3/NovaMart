import type { ApiResponse, Category, Product, Review, User } from './types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.port === '5173'
    ? 'http://localhost:5000/api'
    : '/api');

const getHeaders = (token?: string | null): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  const activeToken = token || localStorage.getItem('auth_token');
  if (activeToken) {
    headers['Authorization'] = `Bearer ${activeToken}`;
  }
  return headers;
};

async function handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
  const data = await response.json();
  if (!response.ok) {
    const errorMsg = data.message || 'An error occurred while communicating with the backend server';
    throw new Error(errorMsg);
  }
  return data;
}

export const api = {
  // Auth API
  auth: {
    login: async (credentials: { email: string; password: string }) => {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(credentials),
      });
      return handleResponse<{ user: User; token: string }>(res);
    },
    register: async (userData: { email: string; password: string; name: string; role?: string }) => {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(userData),
      });
      return handleResponse<{ user: User; token: string }>(res);
    },
    getMe: async () => {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        headers: getHeaders(),
      });
      return handleResponse<User>(res);
    },
  },

  // Categories API
  categories: {
    getAll: async () => {
      const res = await fetch(`${API_BASE_URL}/categories`, {
        method: 'GET',
        headers: getHeaders(),
      });
      return handleResponse<Category[]>(res);
    },
    create: async (data: { name: string; description?: string }) => {
      const res = await fetch(`${API_BASE_URL}/categories`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data),
      });
      return handleResponse<Category>(res);
    },
  },

  // Products API
  products: {
    getAll: async (params?: { categoryId?: string; search?: string; minPrice?: number; maxPrice?: number }) => {
      const query = new URLSearchParams();
      if (params?.categoryId) query.append('categoryId', params.categoryId);
      if (params?.search) query.append('search', params.search);
      if (params?.minPrice !== undefined) query.append('minPrice', params.minPrice.toString());
      if (params?.maxPrice !== undefined) query.append('maxPrice', params.maxPrice.toString());

      const url = `${API_BASE_URL}/products${query.toString() ? `?${query.toString()}` : ''}`;
      const res = await fetch(url, {
        method: 'GET',
        headers: getHeaders(),
      });
      return handleResponse<Product[]>(res);
    },
    getById: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'GET',
        headers: getHeaders(),
      });
      return handleResponse<Product>(res);
    },
    create: async (productData: {
      title: string;
      description: string;
      price: number;
      stock: number;
      categoryId: string;
      status?: string;
    }) => {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(productData),
      });
      return handleResponse<Product>(res);
    },
    delete: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return handleResponse<{ id: string; isDeleted: boolean }>(res);
    },
  },

  // Reviews API
  reviews: {
    getByProduct: async (productId: string) => {
      const res = await fetch(`${API_BASE_URL}/reviews?productId=${productId}`, {
        method: 'GET',
        headers: getHeaders(),
      });
      return handleResponse<Review[]>(res);
    },
    create: async (data: { productId: string; rating: number; comment: string }) => {
      const res = await fetch(`${API_BASE_URL}/reviews`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data),
      });
      return handleResponse<Review>(res);
    },
    delete: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/reviews/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return handleResponse<Review>(res);
    },
  },
};
