import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface Expense {
  id?: string;
  title: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
}

interface ExpenseFormProps {
  isOpen: boolean;
  onClose: () => void;
  expense?: Expense | null;
  categories: string[];
  onSave: (expense: Omit<Expense, 'id'>) => void;
}

const expenseCategories = [
  'Bahan Baku',
  'Operasional',
  'Marketing', 
  'Peralatan',
  'Utilitas',
  'Gaji',
  'Lainnya'
];

export default function ExpenseForm({ 
  isOpen, 
  onClose, 
  expense, 
  categories, 
  onSave 
}: ExpenseFormProps) {
  const [formData, setFormData] = useState<Omit<Expense, 'id'>>({
    title: '',
    amount: 0,
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (expense) {
      setFormData({
        title: expense.title,
        amount: expense.amount,
        category: expense.category,
        description: expense.description || '',
        date: expense.date
      });
    } else {
      setFormData({
        title: '',
        amount: 0,
        category: '',
        description: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
  }, [expense, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-poppins">
            {expense ? 'Edit Pengeluaran' : 'Tambah Pengeluaran Baru'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="font-poppins">Judul Pengeluaran</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              placeholder="Contoh: Pembelian kopi arabika"
              className="font-poppins"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="font-poppins">Kategori</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData({ ...formData, category: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih kategori" className="font-poppins" />
              </SelectTrigger>
              <SelectContent>
                {expenseCategories.map(category => (
                  <SelectItem key={category} value={category} className="font-poppins">
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="font-poppins">Jumlah</Label>
              <Input
                id="amount"
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                required
                min="0"
                placeholder="0"
                className="font-poppins"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date" className="font-poppins">Tanggal</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                className="font-poppins"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="font-poppins">Deskripsi</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              placeholder="Detail pengeluaran..."
              className="font-poppins"
            />
          </div>

          <div className="flex space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 font-poppins">
              Batal
            </Button>
            <Button type="submit" className="flex-1 font-poppins">
              {expense ? 'Perbarui' : 'Simpan'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}