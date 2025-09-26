import Link from 'next/link';
import { getAllProducts } from '../service/api';
import { Product } from '@/types/Product';
import { ProductCard } from '@/components/ProductCard';

export default async function Home({
   searchParams,
}: {
   searchParams?: {
      page?: string;
   };
}) {
   const currentPage = Number(searchParams?.page) || 1;
   const limit = 8;

   const { data: products, count } = (await getAllProducts({
      page: currentPage,
      limit,
   })) as { data: Product[]; count: number };
   const totalPages = Math.ceil(count / limit);

   return (
      <main className="container mx-auto p-4">
         <h1 className="text-3xl font-bold text-center mb-8">Nossos Produtos</h1>

         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
         </div>

         <nav className="flex justify-center items-center gap-4 mt-8">
            <Link
               href={`/?page=${currentPage > 1 ? currentPage - 1 : 1}`}
               className={`px-4 py-2 border rounded ${currentPage <= 1 ? 'bg-gray-300 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50'}`}
               aria-disabled={currentPage <= 1}
            >
               Anterior
            </Link>

            <span>
               Página {currentPage} de {totalPages}
            </span>

            <Link
               href={`/?page=${currentPage < totalPages ? currentPage + 1 : totalPages}`}
               className={`px-4 py-2 border rounded ${currentPage >= totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50'}`}
               aria-disabled={currentPage >= totalPages}
            >
               Próxima
            </Link>
         </nav>
      </main>
   );
}
