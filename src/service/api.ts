'use server';

import { FilterProduct } from '@/types/FilterProduct';
import { Product } from '@/types/Product';
import { User } from '@/types/User';

export interface OptionsRequest extends RequestInit {
   method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS';
}

export const apiFetch = async (endpoint: string, options: OptionsRequest) => {
   const url = `${process.env.REACT_APP_API_URL}${endpoint}`;
   const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
   };

   try {
      const response = await fetch(url, {
         ...options,
         cache: 'no-cache',
         headers,
      });

      if (!response.ok) {
         const errorData = await response.json().catch(() => ({}));
         throw new Error(
            errorData.message || `HTTP error! status: ${response.status}`
         );
      }

      return response.status !== 204 && (await response.json());
   } catch (error) {
      console.error('API request failed:', error);
      throw error;
   }
};

export const getAllProducts = async (
   filter: FilterProduct
): Promise<{
   data: Product[];
   count: number;
}> => {
   const queryParams = new URLSearchParams();
   Object.entries(filter).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
         queryParams.append(key, String(value));
      }
   });

   return apiFetch(`/products?${queryParams.toString()}`, { method: 'GET' });
};

export const createProduct = async (data: Product, token: string) => {
   return apiFetch('/products', {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
   });
};

export const updateProduct = async (
   id: string,
   data: Product,
   token: string
) => {
   return apiFetch(`/products/${id}`, {
      method: 'PUT',
      headers: {
         Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
   });
};

export const deleteProduct = async (id: string, token: string) => {
   return apiFetch(`/products/${id}`, {
      method: 'DELETE',
      headers: {
         Authorization: `Bearer ${token}`,
      },
   });
};

export const registerUser = async (data: User) => {
   return apiFetch('/users', {
      method: 'POST',
      body: JSON.stringify(data),
   });
};

export const loginUser = async (email: string, password: string) => {
   return apiFetch('/auth', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
   });
};

export const getShoppingCart = async (userId: string, token: string) => {
   return apiFetch(`/shopping-carts/${userId}/user`, {
      method: 'GET',
      headers: {
         Authorization: `Bearer ${token}`,
      },
   });
};

export const createShoppingCart = async (
   data: { userId: string; productIds: string[]; isFinish: boolean },
   token: string
) => {
   return apiFetch('/shopping-carts', {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
   });
};

export const updateShoppingCart = async (
   id: string,
   data: { productIds: string[]; userId: string; isFinish: boolean },
   token: string
) => {
   return apiFetch(`/shopping-carts/${id}`, {
      method: 'PUT',
      headers: {
         Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
   });
};

export const finishShoppingCart = async (id: string, token: string) => {
   return apiFetch(`/shopping-carts/${id}/finish`, {
      method: 'PATCH',
      headers: {
         Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ isFinish: true }),
   });
};
