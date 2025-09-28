'use client';

import { useCart } from '@/context/CartContext';
import Modal from './Modal';
import { Dispatch, SetStateAction } from 'react';
import { Delete } from '../../public/Delete';

interface CartModalProps {
   isOpen: boolean;
   setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export default function CartModal({ isOpen, setIsOpen }: CartModalProps) {
   const {
      cart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      totalPrice,
   } = useCart();

   return (
      <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
         <h2 className="mb-6 text-center text-2xl font-bold">
            Carrinho de Compras
         </h2>
         {cart.length === 0 ? (
            <p className="text-center text-gray-600">
               Seu carrinho está vazio.
            </p>
         ) : (
            <div className="flex flex-col gap-4">
               <ul className="max-h-80 space-y-4 overflow-y-auto pr-2">
                  {cart.map((item) => (
                     <li
                        key={item.id}
                        className="flex items-center justify-between gap-4 rounded-md bg-white p-3 shadow"
                     >
                        <img
                           src={item.image}
                           alt={item.name}
                           className="h-16 w-16 rounded-md object-cover"
                        />
                        <div className="flex-grow">
                           <p className="font-semibold">{item.name}</p>
                           <p className="text-sm text-gray-600">
                              {item.price.toLocaleString('pt-BR', {
                                 style: 'currency',
                                 currency: 'BRL',
                              })}
                           </p>
                        </div>
                        <div className="flex items-center gap-2">
                           <button
                              onClick={() => decreaseQuantity(item.id)}
                              className="h-6 w-6 cursor-pointer rounded-full bg-gray-200 text-lg font-bold hover:bg-gray-300"
                           >
                              -
                           </button>
                           <span>{item.quantity}</span>
                           <button
                              onClick={() => increaseQuantity(item.id)}
                              className="h-6 w-6 cursor-pointer rounded-full bg-gray-200 text-lg font-bold hover:bg-gray-300"
                           >
                              +
                           </button>
                        </div>
                        <button
                           onClick={() => removeFromCart(item.id)}
                           className="cursor-pointer text-red-500 hover:text-red-700"
                        >
                           <Delete className="h-5 w-5" />
                        </button>
                     </li>
                  ))}
               </ul>
               <div className="mt-4 border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                     <span>Total:</span>
                     <span>
                        {totalPrice.toLocaleString('pt-BR', {
                           style: 'currency',
                           currency: 'BRL',
                        })}
                     </span>
                  </div>
                  <button className="mt-4 w-full cursor-pointer rounded-md bg-blue-600 py-2 text-white transition-colors hover:bg-blue-700">
                     Finalizar Compra
                  </button>
               </div>
            </div>
         )}
      </Modal>
   );
}
