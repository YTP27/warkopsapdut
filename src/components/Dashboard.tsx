import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  AlertTriangle,
  Star,
  RefreshCw
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface DashboardStats {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  totalTransactions: number;
}

interface SalesData {
  name: string;
  value: number;
}

interface TopMenu {
  name: string;
  sold: number;
  revenue: number;
}

interface LowStockItem {
  name: string;
  stock: number;
}

interface CategoryData {
  name: string;
  value: number;
  color: string;
}

interface Transaction {
  id: string;
  time: string;
  items: string;
  total: number;
  payment: string;
}

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalIncome: 0,
    totalExpenses: 0,
    netProfit: 0,
    totalTransactions: 0
  });
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [topMenus, setTopMenus] = useState<TopMenu[]>([]);
  const [lowStockItems, setLowStockItems] = useState<LowStockItem[]>([]);
  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-8185640a`;

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Initialize sample data first
      await fetch(`${baseUrl}/init-sample-data`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json'
        }
      });

      // Fetch all dashboard data
      const [
        statsRes,
        salesRes,
        topMenusRes,
        lowStockRes,
        categoryRes,
        transactionsRes
      ] = await Promise.all([
        fetch(`${baseUrl}/dashboard/stats`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/weekly-sales`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/top-menus`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/low-stock`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/category-distribution`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/recent-transactions`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        })
      ]);

      const [statsData, salesDataRes, topMenusData, lowStockData, categoryDataRes, transactionsData] = await Promise.all([
        statsRes.json(),
        salesRes.json(),
        topMenusRes.json(),
        lowStockRes.json(),
        categoryRes.json(),
        transactionsRes.json()
      ]);

      if (statsData.success) setStats(statsData.data);
      if (salesDataRes.success) setSalesData(salesDataRes.data);
      if (topMenusData.success) setTopMenus(topMenusData.data);
      if (lowStockData.success) setLowStockItems(lowStockData.data);
      if (categoryDataRes.success) setCategoryData(categoryDataRes.data);
      if (transactionsData.success) setRecentTransactions(transactionsData.data);

    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Gagal memuat data dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 space-y-6 bg-gray-50 min-h-screen font-poppins">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto text-amber-600 mb-4" />
            <p className="text-gray-600">Memuat data dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 space-y-6 bg-gray-50 min-h-screen font-poppins">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertTriangle className="h-8 w-8 mx-auto text-red-600 mb-4" />
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={fetchDashboardData} variant="outline">
              Coba Lagi
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen font-poppins">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Selamat datang di sistem manajemen Teras Kopi & Food</p>
        </div>
        <Button onClick={fetchDashboardData} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Total Pemasukan</p>
              <p className="text-2xl font-bold">Rp {stats.totalIncome.toLocaleString()}</p>
              <p className="text-green-100 text-xs mt-1">Hari ini</p>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <TrendingUp className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-r from-red-500 to-red-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">Total Pengeluaran</p>
              <p className="text-2xl font-bold">Rp {stats.totalExpenses.toLocaleString()}</p>
              <p className="text-red-100 text-xs mt-1">Hari ini</p>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <TrendingDown className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Profit Bersih</p>
              <p className="text-2xl font-bold">Rp {stats.netProfit.toLocaleString()}</p>
              <p className="text-blue-100 text-xs mt-1">Hari ini</p>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <DollarSign className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm font-medium">Total Transaksi</p>
              <p className="text-2xl font-bold">{stats.totalTransactions}</p>
              <p className="text-amber-100 text-xs mt-1">Hari ini</p>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <Package className="h-6 w-6" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Grafik Penjualan Mingguan</h3>
            <Badge variant="outline" className="text-green-600 border-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              Live Data
            </Badge>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  formatter={(value) => [`Rp ${value.toLocaleString()}`, 'Penjualan']}
                  labelStyle={{ color: '#666' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#8B4513" 
                  strokeWidth={3}
                  activeDot={{ r: 6, fill: '#D2691E' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Category Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Perbandingan Kategori</h3>
          <div className="h-80 flex items-center justify-center">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    dataKey="value"
                    startAngle={90}
                    endAngle={450}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Persentase']} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500">Belum ada data kategori</p>
            )}
          </div>
          {categoryData.length > 0 && (
            <div className="flex justify-center space-x-6 mt-4">
              {categoryData.map((entry, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm text-gray-600">{entry.name} ({entry.value}%)</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Menu */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Menu Terlaris</h3>
            <Star className="h-5 w-5 text-amber-500" />
          </div>
          <div className="space-y-4">
            {topMenus.length > 0 ? topMenus.map((menu, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{menu.name}</p>
                  <p className="text-xs text-gray-600">{menu.sold} terjual</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600 text-sm">
                    Rp {menu.revenue.toLocaleString()}
                  </p>
                </div>
              </div>
            )) : (
              <p className="text-gray-500 text-center py-4">Belum ada data penjualan</p>
            )}
          </div>
        </Card>

        {/* Low Stock Alert */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Stok Menipis</h3>
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <div className="space-y-3">
            {lowStockItems.length > 0 ? lowStockItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                <Badge variant="destructive" className="text-xs">
                  {item.stock} tersisa
                </Badge>
              </div>
            )) : (
              <p className="text-green-600 text-center py-4">Semua stok aman!</p>
            )}
          </div>
        </Card>

        {/* Recent Transactions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Transaksi Terbaru</h3>
          <div className="space-y-3">
            {recentTransactions.length > 0 ? recentTransactions.map((transaction, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900 text-sm">{transaction.id}</span>
                  <span className="text-xs text-gray-600">{transaction.time}</span>
                </div>
                <p className="text-xs text-gray-600 mb-2">{transaction.items}</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-green-600 text-sm">
                    Rp {transaction.total.toLocaleString()}
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    {transaction.payment}
                  </Badge>
                </div>
              </div>
            )) : (
              <p className="text-gray-500 text-center py-4">Belum ada transaksi hari ini</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}