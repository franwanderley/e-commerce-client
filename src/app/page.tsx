import Link from 'next/link';
import { getAllProducts } from '../service/api';
import { Product } from '@/types/Product';
import { ProductCard } from '@/components/ProductCard';

interface SearchProps {
   page?: string;
   name?: string;
   minPrice?: string;
   maxPrice?: string;
}


export default async function Home({
   searchParams,
}: {
   searchParams?: SearchProps;
}) {
   const currentPage = Number(searchParams?.page) || 1;
   const limit = 8;

   const filters = {
      page: currentPage,
      limit,
      name: searchParams?.name,
      minPrice: searchParams?.minPrice ? Number(searchParams.minPrice) : undefined,
      maxPrice: searchParams?.maxPrice ? Number(searchParams.maxPrice) : undefined,
   };

   const { data: products, count } = (await getAllProducts(filters)) as {
      data: Product[];
      count: number;
   };
   const totalPages = Math.ceil(count / limit);

   const buildPageUrl = (page: number) => {
      const currentParams: Record<string, string | string[]> = {};
      if (searchParams) {
         Object.entries(searchParams).forEach(([key, value]) => {
            if (value !== undefined) currentParams[key] = value;
         });
      }
      const params = new URLSearchParams(currentParams as Record<string, string>);
      params.set('page', String(page));
      return `/?${params.toString()}`;
   };

   return (
      <main className="container mx-auto p-4">
         <h1 className="text-3xl font-bold text-center mb-8">Nossos Produtos</h1>

         <div className="mb-8 p-4 shadow-md">
            <form action="/" method="GET" className="grid grid-cols-1 gap-4 md:grid-cols-4">
               <input
                  type="text"
                  name="name"
                  placeholder="Nome do produto"
                  defaultValue={searchParams?.name || ''}
                  className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
               />
               <input
                  type="number"
                  name="minPrice"
                  placeholder="Preço Mín."
                  defaultValue={searchParams?.minPrice || ''}
                  step="0.01"
                  className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
               />
               <input
                  type="number"
                  name="maxPrice"
                  placeholder="Preço Máx."
                  defaultValue={searchParams?.maxPrice || ''}
                  step="0.01"
                  className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
               />
               <button
                  type="submit"
                  className="w-full cursor-pointer rounded-md bg-blue-600 py-2 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
               >
                  Filtrar
               </button>
            </form>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
         </div>

         <nav className="flex justify-center items-center gap-4 mt-8">
            <Link
               href={buildPageUrl(currentPage > 1 ? currentPage - 1 : 1)}
               className={`px-4 py-2 border rounded ${currentPage <= 1 ? 'bg-gray-300 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50'}`}
               aria-disabled={currentPage <= 1}
            >
               Anterior
            </Link>

            <span>
               Página {currentPage} de {totalPages}
            </span>

            <Link
               href={buildPageUrl(currentPage < totalPages ? currentPage + 1 : totalPages)}
               className={`px-4 py-2 border rounded ${currentPage >= totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50'}`}
               aria-disabled={currentPage >= totalPages}
            >
               Próxima
            </Link>
         </nav>
      </main>
   );
}
