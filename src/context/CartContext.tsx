'use client';

import { Product } from '@/types/Product';
import {
   createContext,
   useState,
   useContext,
   ReactNode,
   useCallback,
   useMemo,
} from 'react';

export interface CartItem extends Product {
   quantity: number;
}

interface CartContextType {
   cart: CartItem[];
   addToCart: (product: Product) => void;
   removeFromCart: (productId: string | undefined) => void;
   increaseQuantity: (productId: string | undefined) => void;
   decreaseQuantity: (productId: string | undefined) => void;
   totalItems: number;
   totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
   const [cart, setCart] = useState<CartItem[]>([]);

   const addToCart = useCallback((product: Product) => {
      const data = JSON.parse(localStorage.getItem('authToken') || '{}');
      if (!data || !data.access_token) {
         alert('Você precisa estar logado para adicionar produtos ao carrinho.');
         return;
      }
      setCart((prevCart) => {
         const existingItem = prevCart.find((item) => item.id === product.id);
         if (existingItem) {
            return prevCart.map((item) =>
               item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
            );
         }
         return [...prevCart, { ...product, quantity: 1 }];
      });
   }, []);

   const removeFromCart = useCallback((productId: string | undefined) => {
      setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
   }, []);

   const increaseQuantity = useCallback((productId: string | undefined) => {
      setCart((prevCart) =>
         prevCart.map((item) =>
            item.id === productId
               ? { ...item, quantity: item.quantity + 1 }
               : item,
         ),
      );
   }, []);

   const decreaseQuantity = useCallback((productId: string | undefined) => {
      setCart((prevCart) =>
         prevCart
            .map((item) =>
               item.id === productId
                  ? { ...item, quantity: item.quantity - 1 }
                  : item,
            )
            .filter((item) => item.quantity > 0),
      );
   }, []);

   const totalItems = useMemo(
      () => cart.reduce((sum, item) => sum + item.quantity, 0),
      [cart],
   );

   const totalPrice = useMemo(
      () =>
         cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      [cart],
   );

   return (
      <CartContext.Provider
         value={{ cart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, totalItems, totalPrice }}
      >
         {children}
      </CartContext.Provider>
   );
};

export const useCart = () => {
   const context = useContext(CartContext);
   if (context === undefined) {
      throw new Error('useCart must be used within a CartProvider');
   }
   return context;
};
