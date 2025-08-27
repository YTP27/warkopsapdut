import { useState } from 'react';
import { Button } from '../ui/button';
import { RefreshCw, AlertCircle } from 'lucide-react';

import ExpenseTable from './ExpenseTable';
import ExpenseForm from './ExpenseForm';
import { useFinanceManagement } from './hooks/useFinanceManagement';

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
}

export default function FinanceManagement() {
  const {
    expenses,
    categories,
    loading,
    error,
    addExpense,
    updateExpense,
    deleteExpense,
    refetch
  } = useFinanceManagement();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const handleAddExpense = () => {
    setEditingExpense(null);
    setIsFormOpen(true);
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setIsFormOpen(true);
  };

  const handleSaveExpense = async (expenseData: Omit<Expense, 'id'>) => {
    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, expenseData);
      } else {
        await addExpense(expenseData);
      }
      setIsFormOpen(false);
      setEditingExpense(null);
    } catch (err) {
      alert('Gagal menyimpan pengeluaran: ' + err);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus pengeluaran ini?')) {
      try {
        await deleteExpense(id);
      } catch (err) {
        alert('Gagal menghapus pengeluaran: ' + err);
      }
    }
  };

  if (loading) {
    return (
      <div className="p-4 md:p-6 space-y-6 bg-gray-50 min-h-screen font-poppins pt-16 md:pt-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto text-amber-600 mb-4" />
            <p className="text-gray-600">Memuat data keuangan...</p>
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
      <ExpenseTable
        expenses={expenses}
        categories={categories.length > 0 ? categories : ['Bahan Baku', 'Operasional', 'Marketing', 'Peralatan', 'Utilitas', 'Gaji', 'Lainnya']}
        onAddExpense={handleAddExpense}
        onEditExpense={handleEditExpense}
        onDeleteExpense={handleDeleteExpense}
        loading={loading}
      />
      
      <ExpenseForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingExpense(null);
        }}
        expense={editingExpense}
        categories={categories.length > 0 ? categories : ['Bahan Baku', 'Operasional', 'Marketing', 'Peralatan', 'Utilitas', 'Gaji', 'Lainnya']}
        onSave={handleSaveExpense}
      />
    </div>
  );
}