import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../ui/table';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../ui/dropdown-menu';
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Calendar,
  Filter
} from 'lucide-react';

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
}

interface ExpenseTableProps {
  expenses: Expense[];
  categories: string[];
  onAddExpense: () => void;
  onEditExpense: (expense: Expense) => void;
  onDeleteExpense: (id: string) => void;
  loading?: boolean;
}

export default function ExpenseTable({
  expenses,
  categories,
  onAddExpense,
  onEditExpense,
  onDeleteExpense,
  loading = false
}: ExpenseTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const getDateRange = () => {
    const today = new Date();
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    
    return { startOfWeek, startOfMonth };
  };

  const filteredExpenses = (expenses || []).filter(expense => {
    // Add null checks for all string operations
    const title = expense?.title || '';
    const category = expense?.category || '';
    const date = expense?.date || '';
    
    const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || category === selectedCategory;
    
    let matchesDate = true;
    if (dateFilter !== 'all' && date) {
      const expenseDate = new Date(date);
      const { startOfWeek, startOfMonth } = getDateRange();
      
      if (dateFilter === 'week') {
        matchesDate = expenseDate >= startOfWeek;
      } else if (dateFilter === 'month') {
        matchesDate = expenseDate >= startOfMonth;
      }
    }
    
    return matchesSearch && matchesCategory && matchesDate;
  });

  const totalExpenses = filteredExpenses.reduce((sum, expense) => sum + (expense?.amount || 0), 0);

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    try {
      return new Date(dateString).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return '-';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Bahan Baku': 'bg-blue-100 text-blue-800',
      'Operasional': 'bg-green-100 text-green-800',
      'Marketing': 'bg-purple-100 text-purple-800',
      'Peralatan': 'bg-orange-100 text-orange-800',
      'Utilitas': 'bg-yellow-100 text-yellow-800',
      'Gaji': 'bg-red-100 text-red-800',
      'Lainnya': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 font-poppins">
              Manajemen Keuangan
            </h1>
            <p className="text-gray-600 font-poppins text-sm md:text-base">
              Kelola pengeluaran dan pantau arus kas
            </p>
          </div>
          <Button onClick={onAddExpense} className="font-poppins w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Tambah Pengeluaran
          </Button>
        </div>

        {/* Mobile Filters Toggle */}
        <div className="md:hidden">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="w-full font-poppins"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filter & Cari
          </Button>
        </div>
      </div>

      {/* Summary Card */}
      <Card className="p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 font-poppins">Total Pengeluaran</p>
            <p className="text-xl md:text-2xl font-bold text-red-600 font-poppins">
              Rp {totalExpenses.toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 font-poppins">Jumlah Transaksi</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900 font-poppins">
              {filteredExpenses.length}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 font-poppins">Rata-rata per Transaksi</p>
            <p className="text-xl md:text-2xl font-bold text-amber-600 font-poppins">
              Rp {filteredExpenses.length > 0 ? Math.round(totalExpenses / filteredExpenses.length).toLocaleString() : '0'}
            </p>
          </div>
        </div>
      </Card>

      {/* Filters */}
      <Card className={`p-4 ${showFilters || 'hidden md:block'}`}>
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Cari pengeluaran..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 font-poppins"
            />
          </div>
          
          {/* Category Filter */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 font-poppins">Kategori:</p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
                className="font-poppins"
              >
                Semua
              </Button>
              {(categories || []).map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="font-poppins"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Date Filter */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 font-poppins">Periode:</p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={dateFilter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDateFilter('all')}
                className="font-poppins"
              >
                <Calendar className="h-4 w-4 mr-1" />
                Semua
              </Button>
              <Button
                variant={dateFilter === 'week' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDateFilter('week')}
                className="font-poppins"
              >
                Minggu Ini
              </Button>
              <Button
                variant={dateFilter === 'month' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDateFilter('month')}
                className="font-poppins"
              >
                Bulan Ini
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Desktop Table */}
      <Card className="hidden md:block">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-poppins">Tanggal</TableHead>
                <TableHead className="font-poppins">Judul</TableHead>
                <TableHead className="font-poppins">Kategori</TableHead>
                <TableHead className="font-poppins">Jumlah</TableHead>
                <TableHead className="font-poppins">Deskripsi</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 font-poppins">
                    Memuat data pengeluaran...
                  </TableCell>
                </TableRow>
              ) : filteredExpenses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 font-poppins text-gray-500">
                    {searchTerm || selectedCategory !== 'all' || dateFilter !== 'all'
                      ? 'Pengeluaran tidak ditemukan' 
                      : 'Belum ada pengeluaran tercatat'}
                  </TableCell>
                </TableRow>
              ) : (
                filteredExpenses.map(expense => (
                  <TableRow key={expense?.id || Math.random()}>
                    <TableCell className="font-poppins">
                      {formatDate(expense?.date)}
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-gray-900 font-poppins">
                        {expense?.title || '-'}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${getCategoryColor(expense?.category || '')} font-poppins`}>
                        {expense?.category || 'Tidak Kategori'}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-poppins">
                      <span className="font-semibold text-red-600">
                        Rp {(expense?.amount || 0).toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell className="font-poppins max-w-xs">
                      <p className="truncate text-gray-600">
                        {expense?.description || '-'}
                      </p>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onEditExpense(expense)} className="font-poppins">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => onDeleteExpense(expense?.id)}
                            className="text-red-600 font-poppins"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Hapus
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Mobile Card Layout */}
      <div className="md:hidden space-y-3">
        {loading ? (
          <Card className="p-4">
            <div className="text-center py-8 font-poppins">
              Memuat data pengeluaran...
            </div>
          </Card>
        ) : filteredExpenses.length === 0 ? (
          <Card className="p-4">
            <div className="text-center py-8 font-poppins text-gray-500">
              {searchTerm || selectedCategory !== 'all' || dateFilter !== 'all'
                ? 'Pengeluaran tidak ditemukan' 
                : 'Belum ada pengeluaran tercatat'}
            </div>
          </Card>
        ) : (
          filteredExpenses.map(expense => (
            <Card key={expense?.id || Math.random()} className="p-4">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 font-poppins truncate">
                      {expense?.title || '-'}
                    </h3>
                    <p className="text-sm text-gray-500 font-poppins">
                      {formatDate(expense?.date)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <span className="font-semibold text-red-600 font-poppins">
                      Rp {(expense?.amount || 0).toLocaleString()}
                    </span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEditExpense(expense)} className="font-poppins">
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => onDeleteExpense(expense?.id)}
                          className="text-red-600 font-poppins"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <Badge className={`${getCategoryColor(expense?.category || '')} font-poppins text-xs`}>
                    {expense?.category || 'Tidak Kategori'}
                  </Badge>
                </div>
                
                {expense?.description && (
                  <p className="text-sm text-gray-600 font-poppins line-clamp-2">
                    {expense.description}
                  </p>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}