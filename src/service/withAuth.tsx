'use client';

import { useEffect, ComponentType, useState } from 'react';
import { useRouter } from 'next/navigation';

const withAuth = <P extends object>(WrappedComponent: ComponentType<P>) => {
   const AuthComponent = (props: P) => {
      const [isVerified, setIsVerified] = useState(false);
      const router = useRouter();

      useEffect(() => {
         const data = JSON.parse(localStorage.getItem('authToken') || '{}');
         if (!data || data.role !== 'admin') {
            alert('Acesso negado. Por favor, faça login.');
            router.push('/');
         } else {
            setIsVerified(true);
         }
      }, [router]);

      if (isVerified) {
         return <WrappedComponent {...props} />;
      }

      return null;
   };
   return AuthComponent;
};

export default withAuth;
