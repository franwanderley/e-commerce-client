import Link from 'next/link';

export default function Header() {
   return (
      <header className="bg-gray-300 shadow-md sticky top-0 z-10">
         <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-gray-800">
               E-Commerce
            </Link>
            <nav>
               <ul className="flex items-center space-x-6">
                  <li>
                     <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">Home</Link>
                  </li>
                  <li>
                     <Link href="/login" className="text-gray-600 hover:text-gray-900 transition-colors">Login</Link>
                  </li>
                  <li>
                     <Link href="/register" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">Cadastrar</Link>
                  </li>
               </ul>
            </nav>
         </div>
      </header>
   );
}
