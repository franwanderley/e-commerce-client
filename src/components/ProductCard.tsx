'use client';

import { Product } from '@/types/Product';
import { AddShoppingCart } from '../../public/AddShoppingCart';
import { useCart } from '@/context/CartContext';

export const ProductCard = ({ product }: { product: Product }) => {
   const { addToCart } = useCart();

   return (
      <div
         key={product.id}
         className="group relative overflow-hidden rounded-lg border shadow-lg border-zinc-100 transition-shadow"
      >
         <div className="relative">
            <img
               src={product.image}
               alt={product.name}
               className="h-48 w-full object-cover"
            />
            <div className="flex items-center justify-center mt-[-20px]">
               <button
                  onClick={() => addToCart(product)}
                  className="cursor-pointer rounded-full flex p-2 text-zinc-900 bg-zinc-300 hover:bg-zinc-100"
               >
                  <AddShoppingCart className="h-5 w-5 mr-2 align-middle" />
                  Add to Cart
               </button>
            </div>
         </div>
         <div className="p-4">
            <p className="mb-2 text-xl font-medium capitalize">{product.name}</p>
            <p className="font-bold">
               {product.price.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
               })}
            </p>
         </div>
      </div>
   );
};
