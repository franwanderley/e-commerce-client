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
import { Menu } from '../../public/Menu';

export default function Header() {
   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
   const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
   const [user, setUser] = useState<UserAuth>();
   const [isCartModalOpen, setIsCartModalOpen] = useState(false);
   const { totalItems } = useCart();

   const handleLogout = () => {
      localStorage.removeItem('authToken');
      setUser(undefined);
      window.location.href = '/';
   };

   const handleSwitchToRegister = () => {
      setIsLoginModalOpen(false);
      setIsRegisterModalOpen(true);
   };

   const handleSwitchToLogin = () => {
      setIsRegisterModalOpen(false);
      setIsLoginModalOpen(true);
   };

   const navLinks = (
      <>
         <li className="relative">
            <button
               onClick={() => setIsCartModalOpen(true)}
               className="relative cursor-pointer text-gray-600 transition-colors hover:text-gray-900"
            >
               <ShoppingCart className="h-7 w-7 align-middle" />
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
                  <Person className="h-7 w-7 align-middle" />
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
      </>
   );

   useEffect(() => {
      const data = JSON.parse(localStorage.getItem('authToken') || 'null');
      setUser(data);
   }, [isLoginModalOpen, totalItems]);

   return (
      <header className="sticky top-0 z-40 bg-white shadow-md">
         <div className="container mx-auto flex items-center justify-between px-4 py-4">
            <Link href="/" className="text-2xl font-bold text-gray-800">
               E-Commerce
            </Link>
            <nav className="hidden md:block">
               <ul className="flex items-center space-x-6">{navLinks}</ul>
            </nav>
            <div className="md:hidden">
               <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="cursor-pointer text-gray-600 hover:text-gray-900"
               >
                  <Menu />
               </button>
            </div>
         </div>
         {isMobileMenuOpen && (
            <div className="fixed inset-0 z-50 flex flex-col bg-white md:hidden">
               <div className="flex justify-end p-4">
                  <button
                     onClick={() => setIsMobileMenuOpen(false)}
                     className="cursor-pointer text-4xl text-gray-600 hover:text-gray-900"
                  >&times;</button>
               </div>
               <nav className="flex flex-1 items-center justify-center">
                  <ul className="flex flex-col items-center space-y-8 text-xl">
                     {navLinks}
                  </ul>
               </nav>
            </div>
         )}

         <RegisterModal
            isModalOpen={isRegisterModalOpen}
            setIsModalOpen={setIsRegisterModalOpen}
            onSwitchToLogin={handleSwitchToLogin}
         />
         <LoginModal
            isModalOpen={isLoginModalOpen}
            setIsModalOpen={setIsLoginModalOpen}
            onSwitchToRegister={handleSwitchToRegister}
         />
         <CartModal isOpen={isCartModalOpen} setIsOpen={setIsCartModalOpen} />
      </header>
   );
}
