import { registerUser } from '@/service/api';
import { FormEvent, Dispatch, SetStateAction } from 'react';
import { SubmitButton } from './SubmitButton';
import Modal from './Modal';
import { useToast } from '@/context/ToastContext';

interface RegisterModalProps {
   isModalOpen: boolean;
   setIsModalOpen: Dispatch<SetStateAction<boolean>>;
   onSwitchToLogin: () => void;
}

export function RegisterModal({
   isModalOpen,
   setIsModalOpen,
   onSwitchToLogin,
}: RegisterModalProps) {
   const { showToast } = useToast();
   const handleClose = () => setIsModalOpen(false);
   const handleRegisterUserAction = async (formData: FormData) => {
      try {
         const name = formData.get('name') as string;
         const email = formData.get('email') as string;
         const password = formData.get('password') as string;
         const phone = formData.get('phone') as string;
         const document = formData.get('document') as string;

         await registerUser({ name, email, password, phone, document });
         showToast('Cadastro realizado com sucesso! Verifique seu email.', 'success');
         handleClose();
      } catch (error) {
         console.error('Erro ao registrar usuário:', error);
         showToast(error instanceof Error
            ? error.message
            : 'Ocorreu um erro ao tentar entrar. Tente novamente.',
         'error');
      }
   };

   const handlePhoneInput = (e: FormEvent<HTMLInputElement>) => {
      const input = e.currentTarget;
      let value = input.value.replace(/\D/g, '');
      value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
      value = value.replace(/(\d{5})(\d)/, '$1-$2');
      input.value = value;
   };

   const handleDocumentInput = (e: FormEvent<HTMLInputElement>) => {
      const input = e.currentTarget;
      let value = input.value.replace(/\D/g, '');
      value = value.replace(/(\d{3})(\d)/, '$1.$2');
      value = value.replace(/(\d{3})(\d)/, '$1.$2');
      value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      input.value = value;
   };

   return (
      <Modal isOpen={isModalOpen} setIsOpen={setIsModalOpen}>
         <h2 className="mb-4 text-center text-2xl font-bold">Criar Conta</h2>
         <form action={handleRegisterUserAction}>
            <div className="mb-4">
               <label htmlFor="name" className="mb-2 block text-gray-700">
                  Nome
               </label>
               <input
                  type="text"
                  id="name"
                  name="name"
                  className="input-base"
                  required
               />
            </div>
            <div className="mb-4">
               <label htmlFor="email" className="mb-2 block text-gray-700">
                  Email
               </label>
               <input
                  type="email"
                  id="email"
                  name="email"
                  className="input-base"
                  required
               />
            </div>
            <div className="mb-4">
               <label htmlFor="password" className="mb-2 block text-gray-700">
                  Senha
               </label>
               <input
                  type="password"
                  id="password"
                  name="password"
                  className="input-base"
                  required
                  minLength={8}
               />
            </div>
            <div className="mb-4">
               <label htmlFor="phone" className="mb-2 block text-gray-700">
                  Telefone
               </label>
               <input
                  type="text"
                  id="phone"
                  name="phone"
                  onInput={handlePhoneInput}
                  maxLength={15}
                  className="input-base"
                  required
               />
            </div>
            <div className="mb-4">
               <label htmlFor="document" className="mb-2 block text-gray-700">
                  CPF
               </label>
               <input
                  type="text"
                  id="document"
                  name="document"
                  onInput={handleDocumentInput}
                  maxLength={14}
                  className="input-base"
                  required
               />
            </div>
            <SubmitButton title="Cadastrar" />
         </form>
         <p className="mt-4 text-center text-sm text-gray-600">
            Já tem uma conta?{' '}
            <button
               onClick={onSwitchToLogin}
               className="cursor-pointer font-medium text-blue-600 hover:underline focus:outline-none"
            >
               Entrar
            </button>
         </p>
      </Modal>
   );
}
