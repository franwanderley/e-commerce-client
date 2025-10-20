import { Product } from '@/types/Product';
import { Delete } from '../../public/Delete';
import { Edit } from '../../public/Edit';

type ProductTableProps = {
   products: Product[];
   onEdit: (product: Product) => void;
   onDelete: (productId: string) => void;
}

export default function ProductTable({
   products,
   onEdit,
   onDelete,
}: ProductTableProps) {
   return (
      <div className="overflow-x-auto rounded-lg border shadow-md">
         <table className="w-full text-left text-sm text-zinc-800">
            <thead className="bg-zinc-100 text-xs text-zinc-900 uppercase">
               <tr>
                  <th scope="col" className="px-6 py-3">
                     Nome do Produto
                  </th>
                  <th scope="col" className="px-6 py-3">
                     Preço
                  </th>
                  <th scope="col" className="px-6 py-3 text-right">
                     Ações
                  </th>
               </tr>
            </thead>
            <tbody>
               {products.map((product) => (
                  <tr
                     key={product.id}
                     className="border-b bg-zinc-100 hover:bg-zinc-50"
                  >
                     <th
                        scope="row"
                        className="px-6 py-4 font-medium whitespace-nowrap text-zinc-900"
                     >
                        {product.name}
                     </th>
                     <td className="px-6 py-4">
                        {product.price.toLocaleString('pt-BR', {
                           style: 'currency',
                           currency: 'BRL',
                        })}
                     </td>
                     <td className="flex justify-end gap-2 px-6 py-4">
                        <button
                           onClick={() => onEdit(product)}
                           className="font-medium text-blue-600 hover:text-blue-800"
                        >
                           <Edit className="h-6 w-6 cursor-pointer mr-2" />
                        </button>
                        <button
                           onClick={() => product.id && onDelete(product.id)}
                           className="font-medium text-red-600 hover:text-red-800"
                        >
                           <Delete className="h-6 w-6 cursor-pointer" />
                        </button>
                     </td>
                  </tr>
               ))}
               {products.length === 0 && (
                  <tr>
                     <td colSpan={3} className="px-6 py-4 text-center">
                        Nenhum produto encontrado.
                     </td>
                  </tr>
               )}
            </tbody>
         </table>
      </div>
   );
}
