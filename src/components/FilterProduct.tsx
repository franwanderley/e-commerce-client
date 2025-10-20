import Link from "next/link"

export const FilterProduct = ({ searchParams }: { searchParams?: Record<string, string> }) => {
   return (
      <div className="mb-8 p-4 shadow-md">
         <form
            action="/"
            method="GET"
            className="grid grid-cols-1 gap-4 md:grid-cols-5"
         >
            <input
               type="text"
               name="name"
               placeholder="Nome do produto"
               defaultValue={searchParams?.name || ''}
               className="input-base"
            />
            <input
               type="number"
               name="minPrice"
               placeholder="Preço Mín."
               defaultValue={searchParams?.minPrice || ''}
               step="0.01"
               className="input-base"
            />
            <input
               type="number"
               name="maxPrice"
               placeholder="Preço Máx."
               defaultValue={searchParams?.maxPrice || ''}
               step="0.01"
               className="input-base"
            />
            <button
               type="submit"
               className="cursor-pointer rounded-md bg-blue-600 py-2 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
                  Filtrar
            </button>
            <Link
               href="/"
               className="flex cursor-pointer items-center justify-center rounded-md bg-gray-600 text-white transition-colors hover:bg-gray-700"
            >
                  Limpar Filtro
            </Link>
         </form>
      </div>
   )
}