import { Product } from "@/types/Product";

export const ProductCard = ({ product }: { product: Product }) => {
   return (
      <div key={product.id} className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
         <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
         <div className="p-4">
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-700 font-bold">
               {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
         </div>
      </div>
   );
}