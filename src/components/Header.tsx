'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { LoginModal } from './LoginModal';
import { RegisterModal } from './RegisterModal';

export default function Header() {
   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
   const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
   const [isAuthenticated, setIsAuthenticated] = useState(false);

   useEffect(() => {
      const token = localStorage.getItem('authToken');
      setIsAuthenticated(!!token);
   }, [isLoginModalOpen]);

   const handleLogout = () => {
      localStorage.removeItem('authToken');
      setIsAuthenticated(false);
      window.location.href = '/';
   };

   return (
      <header className="sticky top-0 z-40 bg-white shadow-md">
         <div className="container mx-auto flex items-center justify-between px-4 py-4">
            <Link href="/" className="text-2xl font-bold text-gray-800">
               E-Commerce
            </Link>
            <nav>
               <ul className="flex items-center space-x-6">
                  <li>
                     <Link
                        href="/"
                        className="text-gray-600 transition-colors hover:text-gray-900"
                     >
                        Home
                     </Link>
                  </li>
                  {isAuthenticated ? (
                     <>
                        <li>
                           <Link href="/products" className="text-gray-600 transition-colors hover:text-gray-900">
                              produtos
                           </Link>
                        </li>
                        <li>
                           Admin 
                           <button onClick={handleLogout} className="cursor-pointer rounded-md bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700" >
                              Sair
                           </button>
                        </li>
                     </>
                  ) : (
                     <>
                        <li>
                           <button
                              onClick={() => setIsLoginModalOpen(true)}
                              className="cursor-pointer text-gray-600 transition-colors hover:text-gray-900"
                           >
                              Login
                           </button>
                        </li>
                        <li>
                           <button
                              onClick={() => setIsRegisterModalOpen(true)}
                              className="cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
                           >
                              Cadastrar
                           </button>
                        </li>
                     </>
                  )}
               </ul>
            </nav>
         </div>
         <RegisterModal
            isModalOpen={isRegisterModalOpen}
            setIsModalOpen={setIsRegisterModalOpen}
         />
         <LoginModal
            isModalOpen={isLoginModalOpen}
            setIsModalOpen={setIsLoginModalOpen}
         />
      </header>
   );
}
