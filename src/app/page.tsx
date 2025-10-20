import Link from 'next/link';
import { getAllProducts } from '../service/api';
import { ProductCard } from '@/components/ProductCard';
import { FilterProduct } from '@/components/FilterProduct';

export default async function Home({
   searchParams,
}: {
   searchParams?: Record<string, string>;
}) {
   const currentPage = Number(searchParams?.page) || 1;
   const limit = 8;

   const filters = {
      page: currentPage,
      limit,
      name: searchParams?.name,
      minPrice: searchParams?.minPrice
         ? Number(searchParams.minPrice)
         : undefined,
      maxPrice: searchParams?.maxPrice
         ? Number(searchParams.maxPrice)
         : undefined,
   };

   const { data: products, count } = await getAllProducts(filters);
   const totalPages = Math.ceil(count / limit);

   const buildPageUrl = (page: number) => {
      const currentParams: Record<string, string | string[]> = {};
      if (searchParams) {
         Object.entries(searchParams).forEach(([key, value]) => {
            if (value !== undefined) currentParams[key] = value;
         });
      }
      const params = new URLSearchParams(
         currentParams as Record<string, string>
      );
      params.set('page', String(page));
      return `/?${params.toString()}`;
   };

   return (
      <main className="container mx-auto p-4">
         <h1 className="mb-8 text-center text-3xl font-bold">
            Nossos Produtos
         </h1>

         <FilterProduct searchParams={searchParams} />

         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
               <ProductCard key={product.id} product={product} />
            ))}
         </div>

         <nav className="mt-8 flex items-center justify-center gap-4">
            <Link
               href={buildPageUrl(currentPage > 1 ? currentPage - 1 : 1)}
               className={`rounded border px-4 py-2 text-gray-700 ${currentPage <= 1 ? 'cursor-not-allowed bg-gray-100' : 'cursor-pointer bg-white hover:bg-gray-50'}`}
               aria-disabled={currentPage <= 1}
            >
               Anterior
            </Link>

            <span>
               Página {currentPage} de {totalPages}
            </span>

            <Link
               href={buildPageUrl(
                  currentPage < totalPages ? currentPage + 1 : totalPages
               )}
               className={`rounded border px-4 py-2 text-gray-700 ${currentPage >= totalPages ? 'cursor-not-allowed bg-gray-100' : 'cursor-pointer bg-white hover:bg-gray-50'}`}
               aria-disabled={currentPage >= totalPages}
            >
               Próxima
            </Link>
         </nav>
      </main>
   );
}
