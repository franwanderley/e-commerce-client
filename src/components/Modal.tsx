import { ReactNode, Dispatch, SetStateAction } from 'react';

interface ModalProps {
   isOpen: boolean;
   setIsOpen: Dispatch<SetStateAction<boolean>>;
   children: ReactNode;
}

export default function Modal({ isOpen, setIsOpen, children }: ModalProps) {
   if (!isOpen) {
      return null;
   }

   const handleClose = () => setIsOpen(false);

   return (
      <div
         className="bg-opacity-60 fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black pt-10"
         onClick={handleClose}
      >
         <div
            className="relative w-full max-w-md rounded-lg bg-gray-300 p-8 text-gray-700 shadow-xl"
            onClick={(e) => e.stopPropagation()}
         >
            <button
               onClick={handleClose}
               className="absolute top-3 right-4 cursor-pointer text-2xl font-bold text-gray-500 hover:text-gray-800"
            >
               {' '}
               &times;{' '}
            </button>
            {children}
         </div>
      </div>
   );
}
