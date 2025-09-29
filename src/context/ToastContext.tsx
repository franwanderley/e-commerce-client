'use client';

import { createContext, useContext, ReactNode } from 'react';
import { Toaster, toast } from 'react-hot-toast';

type ToastType = 'success' | 'error' | 'default';

interface ToastContextType {
   showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
   const showToast = (message: string, type: ToastType = 'default') => {
      switch (type) {
      case 'success':
         toast.success(message);
         break;
      case 'error':
         toast.error(message);
         break;
      default:
         toast(message);
      }
   };

   return (
      <ToastContext.Provider value={{ showToast }}>
         {children}
         <Toaster position="top-right" />
      </ToastContext.Provider>
   );
};

export const useToast = () => {
   const context = useContext(ToastContext);
   if (context === undefined) {
      throw new Error('useToast must be used within a ToastProvider');
   }
   return context;
};
