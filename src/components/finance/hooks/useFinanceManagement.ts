import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
}

export function useFinanceManagement() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-8185640a`;

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${baseUrl}/expenses`, {
        headers: { 'Authorization': `Bearer ${publicAnonKey}` }
      });
      const data = await response.json();
      
      if (data.success) {
        setExpenses(data.data);
        const uniqueCategories = [...new Set(data.data.map((e: Expense) => e.category))];
        setCategories(uniqueCategories);
      }
    } catch (err) {
      console.error('Error fetching expenses:', err);
      setError('Gagal memuat data pengeluaran');
    } finally {
      setLoading(false);
    }
  };

  const addExpense = async (expenseData: Omit<Expense, 'id'>) => {
    try {
      const response = await fetch(`${baseUrl}/expenses`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(expenseData)
      });

      const result = await response.json();
      
      if (result.success) {
        await fetchExpenses(); // Refresh data
        return result.data;
      } else {
        throw new Error(result.error || 'Gagal menambah pengeluaran');
      }
    } catch (err) {
      console.error('Error adding expense:', err);
      throw err;
    }
  };

  const updateExpense = async (id: string, expenseData: Omit<Expense, 'id'>) => {
    try {
      const response = await fetch(`${baseUrl}/expenses/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(expenseData)
      });

      const result = await response.json();
      
      if (result.success) {
        await fetchExpenses(); // Refresh data
        return result.data;
      } else {
        throw new Error(result.error || 'Gagal mengupdate pengeluaran');
      }
    } catch (err) {
      console.error('Error updating expense:', err);
      throw err;
    }
  };

  const deleteExpense = async (id: string) => {
    try {
      const response = await fetch(`${baseUrl}/expenses/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${publicAnonKey}` }
      });

      const result = await response.json();
      
      if (result.success) {
        await fetchExpenses(); // Refresh data
        return true;
      } else {
        throw new Error(result.error || 'Gagal menghapus pengeluaran');
      }
    } catch (err) {
      console.error('Error deleting expense:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return {
    expenses,
    categories,
    loading,
    error,
    addExpense,
    updateExpense,
    deleteExpense,
    refetch: fetchExpenses
  };
}