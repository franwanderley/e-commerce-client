'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types/Product';
import { createProduct, updateProduct } from '@/service/api';
import Modal from './Modal';
import { SubmitButton } from './SubmitButton';

interface ProductAdminModalProps {
   product: Product | null;
   onClose: () => void;
}

export default function ProductAdminModal({
   product,
   onClose,
}: ProductAdminModalProps) {
   const [name, setName] = useState('');
   const [price, setPrice] = useState('');
   const [image, setImage] = useState('');


   const handleSubmit = async (formData: FormData) => {
      const data = JSON.parse(localStorage.getItem('authToken') || '{}');
      if (!data) return;

      const productData = {
         name: formData.get('name') as string,
         price: parseFloat(formData.get('price') as string),
         image: formData.get('image') as string,
      };

      try {
         if (product && product.id) {
            await updateProduct(product.id, productData, data.access_token);
            alert('Produto atualizado com sucesso!');
         } else {
            await createProduct(productData, data.access_token);
            alert('Produto criado com sucesso!');
         }
         onClose();
      } catch (error) {
         console.error('Falha ao salvar produto:', error);
         alert(
            error instanceof Error
               ? error.message
               : 'Ocorreu um erro ao tentar entrar. Tente novamente.'
         );
      }
   };

   useEffect(() => {
      if (product) {
         setName(product.name);
         setPrice(String(product.price));
         setImage(product.image);
      }
   }, [product]);

   return (
      <Modal isOpen={true} setIsOpen={() => onClose()}>
         <h2 className="mb-4 text-center text-2xl font-bold">
            {product ? 'Editar Produto' : 'Criar Produto'}
         </h2>
         <form action={handleSubmit}>
            <div className="mb-4">
               <label
                  htmlFor="product-name"
                  className="mb-2 block text-gray-700"
               >
                  Nome
               </label>
               <input
                  type="text"
                  id="product-name"
                  name="name"
                  defaultValue={name}
                  className="input-base"
                  required
               />
            </div>
            <div className="mb-4">
               <label
                  htmlFor="product-price"
                  className="mb-2 block text-gray-700"
               >
                  Preço
               </label>
               <input
                  type="number"
                  id="product-price"
                  name="price"
                  defaultValue={price}
                  className="input-base"
                  step="0.01"
                  required
               />
            </div>
            <div className="mb-4">
               <label
                  htmlFor="product-image"
                  className="mb-2 block text-gray-700"
               >
                  URL da Imagem
               </label>
               <input
                  type="url"
                  id="product-image"
                  name="image"
                  defaultValue={image}
                  className="input-base"
                  required
               />
            </div>
            <SubmitButton
               title={product ? 'Salvar Alterações' : 'Criar Produto'}
            />
         </form>
      </Modal>
   );
}
