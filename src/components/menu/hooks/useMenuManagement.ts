import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
  stock: number;
  image?: string;
}

export function useMenuManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-8185640a`;

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${baseUrl}/products`, {
        headers: { 'Authorization': `Bearer ${publicAnonKey}` }
      });
      const data = await response.json();
      
      if (data.success) {
        setProducts(data.data);
        const uniqueCategories = [...new Set(data.data.map((p: Product) => p.category))];
        setCategories(uniqueCategories);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Gagal memuat produk');
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (productData: Omit<Product, 'id'>) => {
    try {
      const response = await fetch(`${baseUrl}/products`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
      });

      const result = await response.json();
      
      if (result.success) {
        await fetchProducts(); // Refresh data
        return result.data;
      } else {
        throw new Error(result.error || 'Gagal menambah produk');
      }
    } catch (err) {
      console.error('Error adding product:', err);
      throw err;
    }
  };

  const updateProduct = async (id: string, productData: Omit<Product, 'id'>) => {
    try {
      const response = await fetch(`${baseUrl}/products/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
      });

      const result = await response.json();
      
      if (result.success) {
        await fetchProducts(); // Refresh data
        return result.data;
      } else {
        throw new Error(result.error || 'Gagal mengupdate produk');
      }
    } catch (err) {
      console.error('Error updating product:', err);
      throw err;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const response = await fetch(`${baseUrl}/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${publicAnonKey}` }
      });

      const result = await response.json();
      
      if (result.success) {
        await fetchProducts(); // Refresh data
        return true;
      } else {
        throw new Error(result.error || 'Gagal menghapus produk');
      }
    } catch (err) {
      console.error('Error deleting product:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    categories,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    refetch: fetchProducts
  };
}