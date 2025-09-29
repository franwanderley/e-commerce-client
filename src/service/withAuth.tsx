'use client';

import { useEffect, ComponentType, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/context/ToastContext';

const withAuth = <P extends object>(WrappedComponent: ComponentType<P>) => {
   const AuthComponent = (props: P) => {
      const [isVerified, setIsVerified] = useState(false);
      const router = useRouter();
      const { showToast } = useToast();

      useEffect(() => {
         const data = JSON.parse(localStorage.getItem('authToken') || '{}');
         if (!data || data.role !== 'admin') {
            showToast('Acesso negado. Por favor, faça login.', 'error');
            router.push('/');
         } else {
            setIsVerified(true);
         }
      }, [router, showToast]);

      if (isVerified) {
         return <WrappedComponent {...props} />;
      }

      return null;
   };
   return AuthComponent;
};

export default withAuth;
