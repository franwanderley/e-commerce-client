'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LoginModal } from './LoginModal';
import { RegisterModal } from './RegisterModal';

export default function Header() {
   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
   const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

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
