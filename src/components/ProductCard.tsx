import { Product } from '@/types/Product';
import { ShoppingCart } from '../../public/shopping-cart';

export const ProductCard = ({ product }: { product: Product }) => {
   return (
      <div
         key={product.id}
         className="group relative overflow-hidden rounded-lg border shadow-lg transition-shadow duration-300 hover:shadow-xl"
      >
         <div className="relative">
            <img
               src={product.image}
               alt={product.name}
               className="h-48 w-full object-cover"
            />
            <div className="bg-opacity-40 absolute inset-0 flex items-center justify-center bg-black opacity-0 transition-opacity duration-300 group-hover:opacity-100">
               <button className="cursor-pointer rounded-full bg-white p-2 text-gray-800 hover:bg-gray-200">
                  <ShoppingCart className="h-6 w-6" />
               </button>
            </div>
         </div>
         <div className="p-4">
            <h2 className="mb-2 text-xl font-semibold">{product.name}</h2>
            <p className="font-bold text-gray-700">
               {product.price.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
               })}
            </p>
         </div>
      </div>
   );
};
