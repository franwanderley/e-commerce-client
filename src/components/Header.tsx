'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { LoginModal } from './LoginModal';
import { RegisterModal } from './RegisterModal';
import CartModal from './CartModal';
import { ShoppingCart } from '../../public/ShoppingCart';
import { UserAuth } from '@/types/UserAuth';
import { Person } from '../../public/Person';


export default function Header() {
   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
   const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
   const [user, setUser] = useState<UserAuth>();
   const [isCartModalOpen, setIsCartModalOpen] = useState(false);
   const { totalItems } = useCart();

   useEffect(() => {
      const data = JSON.parse(localStorage.getItem('authToken') || 'null');
      setUser(data);
   }, [isLoginModalOpen, totalItems]);

   const handleLogout = () => {
      localStorage.removeItem('authToken');
      setUser(undefined);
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
                  <li className="relative">
                     <button
                        onClick={() => setIsCartModalOpen(true)}
                        className="relative cursor-pointer text-gray-600 transition-colors hover:text-gray-900"
                     >
                        <ShoppingCart className="align-middle h-7 w-7" />
                        {totalItems > 0 && (
                           <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {totalItems}
                           </span>
                        )}
                     </button>
                  </li>
                  <li>
                     <Link
                        href="/"
                        className="text-gray-600 transition-colors hover:text-gray-900"
                     >
                        Home
                     </Link>
                  </li>
                  {user ? (
                     <>
                        {user.role === 'admin' && (
                           <li>
                              <Link
                                 href="/products"
                                 className="text-gray-600 transition-colors hover:text-gray-900"
                              >
                                 produtos
                              </Link>
                           </li>
                        )}
                        <li>
                           <Person className="align-middle h-7 w-7" />
                        </li>
                        <li>
                           <button
                              onClick={handleLogout}
                              className="cursor-pointer rounded-md bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700"
                           >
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
         <CartModal isOpen={isCartModalOpen} setIsOpen={setIsCartModalOpen} />
      </header>
   );
}
