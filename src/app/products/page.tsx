'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types/Product';
import { getAllProducts, deleteProduct } from '@/service/api';
import withAuth from '@/service/withAuth';
import ProductTable from '@/components/ProductTable';
import ProductAdminModal from '@/components/ProductAdminModal';
import { useToast } from '@/context/ToastContext';

function ProductsPage() {
   const [products, setProducts] = useState<Product[]>([]);
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [editingProduct, setEditingProduct] = useState<Product | null>(null);
   const { showToast } = useToast();

   const fetchProducts = async () => {
      try {
         const { data } = await getAllProducts({ page: 1, limit: 100 });
         setProducts(data);
      } catch (error) {
         console.error('Falha ao buscar produtos:', error);
         showToast('Não foi possível carregar os produtos.', 'error');
      }
   };

   const handleCreate = () => {
      setEditingProduct(null);
      setIsModalOpen(true);
   };

   const handleEdit = (product: Product) => {
      setEditingProduct(product);
      setIsModalOpen(true);
   };

   const handleDelete = async (productId: string) => {
      if (window.confirm('Tem certeza que deseja excluir este produto?')) {
         const data = JSON.parse(localStorage.getItem('authToken') || '{}');
         if (!data?.access_token) return;

         try {
            await deleteProduct(productId, data.access_token);
            showToast('Produto excluído com sucesso!', 'success');
            fetchProducts();
         } catch (error) {
            console.error('Falha ao excluir produto:', error);
            showToast(error instanceof Error
               ? error.message
               : 'Ocorreu um erro ao tentar entrar. Tente novamente.',
            'error');
         }
      }
   };

   const handleModalClose = () => {
      setIsModalOpen(false);
      fetchProducts();
   };

   useEffect(() => {
      fetchProducts();
   }, []);

   return (
      <main className="container mx-auto p-4">
         <div className="mb-8 flex items-center justify-between">
            <h1 className="text-3xl font-bold">Gerenciar Produtos</h1>
            <button
               onClick={handleCreate}
               className=" cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
            >
               Criar Produto
            </button>
         </div>
         <ProductTable
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
         />
         {isModalOpen && (
            <ProductAdminModal
               product={editingProduct}
               onClose={handleModalClose}
            />
         )}
      </main>
   );
}

export default withAuth(ProductsPage);
