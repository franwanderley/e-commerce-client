'use client';

import { Product } from '@/types/Product';
import {
   createShoppingCart,
   getShoppingCart,
   updateShoppingCart,
} from '@/service/api';
import { UserAuth } from '@/types/UserAuth';
import {
   createContext,
   useState,
   useContext,
   ReactNode,
   useCallback,
   useMemo,
   useEffect,
} from 'react';
import { useToast } from './ToastContext';

interface CartContextType {
   cart: Product[];
   addToCart: (product: Product) => void;
   removeFromCart: (productId: string) => void;
   finishCart: () => void;
   totalItems: number;
   totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
   const [cart, setCart] = useState<Product[]>([]);
   const [cartId, setCartId] = useState<string | null>(null);
   const [userAuth, setUserAuth] = useState<UserAuth | null>(null);
   const { showToast } = useToast();

   const fetchCart = async (userId: string, token: string) => {
      try {
         if (!userId || !token) return;
         const shoppingCart = await getShoppingCart(userId, token);
         setCart(shoppingCart.products);
         setCartId(shoppingCart.id);
      } catch (error) {
         showToast(error instanceof Error
            ? error.message
            : 'Ocorreu um erro ao tentar entrar. Tente novamente.',
         'error');
         console.error('Falha ao buscar carrinho:', error);
      }
   };

   const syncCart = useCallback(async (updatedCart: Product[]) => {
      if (!userAuth) return;
      const { id: userId, access_token } = userAuth;

      const productIds = updatedCart.reduce<string[]>((ids, item) => item.id ? [...ids, item.id] : ids,[]);

      try {
         if (cartId) {
            await updateShoppingCart(
               cartId,
               { productIds, userId, isFinish: false },
               access_token
            );
         } else {
            const newCart = await createShoppingCart(
               { userId, productIds, isFinish: false },
               access_token
            );
            setCartId(newCart.id);
         }
      } catch (error) {
         showToast(error instanceof Error
            ? error.message
            : 'Ocorreu um erro ao tentar entrar. Tente novamente.',
         'error');
         console.error('Falha ao sincronizar carrinho:', error);
      }
   }, [userAuth, cartId, showToast]);

   const addToCart = useCallback(
      (product: Product) => {
         if (!userAuth) {
            showToast('Você precisa estar logado para adicionar produtos ao carrinho.','error');
            return;
         }
         setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
               showToast(`${product.name} já está no carrinho.`);
               return prevCart;
            }
            return [...prevCart, product];
         });
         showToast(`${product.name} foi adicionado ao carrinho!`, 'success');
      },
      [userAuth, showToast]
   );

   const removeFromCart = (productId: string) => {
      setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
   };

   const finishCart = async () => {
      if (!userAuth || !cartId) return;
      const { id: userId, access_token } = userAuth;
      const productIds = cart.reduce<string[]>((ids, item) => item.id ? [...ids, item.id] : ids, []);
      
      try {
         await updateShoppingCart(
            cartId,
            { userId, productIds, isFinish: true },
            access_token
         );
         setCart([]);
         showToast('Compra finalizada com sucesso!', 'success');
         setCartId(null);
      } catch (error) {
         console.error('Falha ao finalizar compra:', error);
         showToast(error instanceof Error
            ? error.message
            : 'Ocorreu um erro ao tentar entrar. Tente novamente.',
         'error');
      }
   };

   const totalItems = cart.length;

   const totalPrice = useMemo(
      () => cart.reduce((sum, item) => sum + item.price, 0),
      [cart]
   );

   useEffect(() => {
      const data = localStorage.getItem('authToken');
      if (data) {
         const parsedUser: UserAuth = JSON.parse(data);
         setUserAuth(parsedUser);
         fetchCart(parsedUser.id, parsedUser.access_token);
      }
   }, []);

   useEffect(() => {
      const handler = setTimeout(() => {
         if (userAuth && (cart.length > 0 || (cart.length === 0 && cartId !== null))) {
            syncCart(cart);
         }
      }, 500);

      return () => {
         clearTimeout(handler);
      };
   }, [cart, userAuth, cartId, syncCart]);

   return (
      <CartContext.Provider
         value={{
            cart,
            addToCart,
            removeFromCart,
            finishCart,
            totalItems,
            totalPrice,
         }}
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
