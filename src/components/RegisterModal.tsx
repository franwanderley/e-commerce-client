import { registerUser } from '@/service/api';
import { FormEvent, Dispatch, SetStateAction } from 'react';
import { SubmitButton } from './SubmitButton';
import Modal from './Modal';

interface RegisterModalProps {
   isModalOpen: boolean;
   setIsModalOpen: Dispatch<SetStateAction<boolean>>;
}

const inputClasses =
   'w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500';

export function RegisterModal({
   isModalOpen,
   setIsModalOpen,
}: RegisterModalProps) {
   const handleClose = () => setIsModalOpen(false);
   const handleRegisterUserAction = async (formData: FormData) => {
      try {
         const name = formData.get('name') as string;
         const email = formData.get('email') as string;
         const password = formData.get('password') as string;
         const phone = formData.get('phone') as string;
         const document = formData.get('document') as string;

         await registerUser({ name, email, password, phone, document });
         alert('Cadastro simulado com sucesso! Verifique seu email');
         handleClose();
      } catch (error) {
         console.error('Erro ao registrar usuário:', error);
         alert('Ocorreu um erro ao tentar cadastrar. Tente novamente.');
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
                  className={inputClasses}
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
                  className={inputClasses}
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
                  className={inputClasses}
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
                  className={`${inputClasses}`}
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
                  className={`${inputClasses}`}
                  required
               />
            </div>
            <SubmitButton title="Cadastrar" />
         </form>
      </Modal>
   );
}
