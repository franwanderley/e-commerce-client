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

      return await response.json();
   } catch (error) {
      console.error('API request failed:', error);
      throw error;
   }
};

export const getAllProducts = async (filter: FilterProduct) => {
   const queryParams = new URLSearchParams();
   Object.entries(filter).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
         queryParams.append(key, String(value));
      }
   });

   return apiFetch(`/products?${queryParams.toString()}`, { method: 'GET' });
};

export const createProduct = async (data: Product) => {
   return apiFetch('/products', {
      method: 'POST',
      body: JSON.stringify(data),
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
}


