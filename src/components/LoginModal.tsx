import { loginUser } from '@/service/api';
import { Dispatch, SetStateAction } from 'react';
import { SubmitButton } from './SubmitButton';
import Modal from './Modal';

interface LoginModalProps {
   isModalOpen: boolean;
   setIsModalOpen: Dispatch<SetStateAction<boolean>>;
}

export function LoginModal({ isModalOpen, setIsModalOpen }: LoginModalProps) {
   const handleClose = () => setIsModalOpen(false);
   const handleLoginUserAction = async (formData: FormData) => {
      try {
         const email = formData.get('email') as string;
         const password = formData.get('password') as string;

         const response = await loginUser(email, password);
         localStorage.setItem('authToken', JSON.stringify(response)); 
         alert('Login realizado com sucesso!');
         handleClose();
      } catch (error) {
         console.error('Erro ao fazer login:', error);
         alert(
            error instanceof Error
               ? error.message
               : 'Ocorreu um erro ao tentar entrar. Tente novamente.'
         );
      }
   };

   return (
      <Modal isOpen={isModalOpen} setIsOpen={setIsModalOpen}>
         <h2 className="mb-4 text-center text-2xl font-bold">Entrar</h2>
         <form action={handleLoginUserAction}>
            <div className="mb-4">
               <label
                  htmlFor="login-email"
                  className="mb-2 block text-gray-700"
               >
                  Email
               </label>
               <input
                  type="email"
                  id="login-email"
                  name="email"
                  className="input-base"
                  required
               />
            </div>
            <div className="mb-4">
               <label
                  htmlFor="login-password"
                  className="mb-2 block text-gray-700"
               >
                  Senha
               </label>
               <input
                  type="password"
                  id="login-password"
                  name="password"
                  className="input-base"
                  required
               />
            </div>
            <SubmitButton title="Entrar" />
         </form>
      </Modal>
   );
}
