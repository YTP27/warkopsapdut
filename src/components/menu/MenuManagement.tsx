import { useState } from 'react';
import { Button } from '../ui/button';
import { RefreshCw, AlertCircle } from 'lucide-react';

import ProductTable from './ProductTable';
import ProductForm from './ProductForm';
import { useMenuManagement } from './hooks/useMenuManagement';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
  stock: number;
  image?: string;
}

export default function MenuManagement() {
  const {
    products,
    categories,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    refetch
  } = useMenuManagement();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleSaveProduct = async (productData: Omit<Product, 'id'>) => {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
      } else {
        await addProduct(productData);
      }
      setIsFormOpen(false);
      setEditingProduct(null);
    } catch (err) {
      alert('Gagal menyimpan produk: ' + err);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      try {
        await deleteProduct(id);
      } catch (err) {
        alert('Gagal menghapus produk: ' + err);
      }
    }
  };

  if (loading) {
    return (
      <div className="p-4 md:p-6 space-y-6 bg-gray-50 min-h-screen font-poppins pt-16 md:pt-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto text-amber-600 mb-4" />
            <p className="text-gray-600">Memuat data produk...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 md:p-6 space-y-6 bg-gray-50 min-h-screen font-poppins pt-16 md:pt-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertCircle className="h-8 w-8 mx-auto text-red-600 mb-4" />
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={refetch} variant="outline">
              Coba Lagi
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6 bg-gray-50 min-h-screen font-poppins pt-16 md:pt-6">
      <ProductTable
        products={products}
        categories={categories}
        onAddProduct={handleAddProduct}
        onEditProduct={handleEditProduct}
        onDeleteProduct={handleDeleteProduct}
        loading={loading}
      />
      
      <ProductForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProduct(null);
        }}
        product={editingProduct}
        categories={categories.length > 0 ? categories : ['Makanan', 'Minuman', 'Snack']}
        onSave={handleSaveProduct}
      />
    </div>
  );
}