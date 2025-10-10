export default function Loading() {
   return (
      <main className="container mx-auto p-4">


         <div className="mb-8 p-4 shadow-md">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
               <div className="h-10 animate-pulse rounded-md bg-gray-300"></div>
               <div className="h-10 animate-pulse rounded-md bg-gray-300"></div>
               <div className="h-10 animate-pulse rounded-md bg-gray-300"></div>
               <div className="h-10 animate-pulse rounded-md bg-gray-300"></div>
               <div className="h-10 animate-pulse rounded-md bg-gray-300"></div>
            </div>
         </div>

         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
               <div
                  key={index}
                  className="rounded-lg border bg-white p-4 shadow-sm"
               >
                  <div className="relative h-48 w-full animate-pulse rounded-md bg-gray-300"></div>
                  <div className="mt-4">
                     <div className="h-6 w-3/4 animate-pulse rounded-md bg-gray-300"></div>
                     <div className="mt-2 h-8 w-1/2 animate-pulse rounded-md bg-gray-300"></div>
                     <div className="mt-4 h-10 w-full animate-pulse rounded-md bg-gray-300"></div>
                  </div>
               </div>
            ))}
         </div>

         <nav className="mt-8 flex items-center justify-center gap-4">
            <div className="h-10 w-24 animate-pulse rounded-md bg-gray-300"></div>
            <div className="h-6 w-28 animate-pulse rounded-md bg-gray-300"></div>
            <div className="h-10 w-24 animate-pulse rounded-md bg-gray-300"></div>
         </nav>
      </main>
   );
}
