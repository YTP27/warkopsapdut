import { Button } from '../ui/button';
import { RefreshCw, AlertTriangle, TrendingUp, TrendingDown, DollarSign, Package } from 'lucide-react';

import SummaryCard from './SummaryCard';
import SalesChart from './SalesChart';
import TopMenuTable from './TopMenuTable';
import CategoryPie from './CategoryPie';
import LowStockAlert from './LowStockAlert';
import RecentTransactions from './RecentTransactions';
import { useDashboardData } from './hooks/useDashboardData';

export default function Dashboard() {
  const { data, loading, error, refetch } = useDashboardData();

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
            <Button onClick={refetch} variant="outline">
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
        <Button onClick={refetch} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Total Pemasukan"
          value={`Rp ${data.stats.totalIncome.toLocaleString()}`}
          subtitle="Hari ini"
          icon={TrendingUp}
          bgGradient="bg-gradient-to-r from-green-500 to-green-600"
        />
        <SummaryCard
          title="Total Pengeluaran"
          value={`Rp ${data.stats.totalExpenses.toLocaleString()}`}
          subtitle="Hari ini"
          icon={TrendingDown}
          bgGradient="bg-gradient-to-r from-red-500 to-red-600"
        />
        <SummaryCard
          title="Profit Bersih"
          value={`Rp ${data.stats.netProfit.toLocaleString()}`}
          subtitle="Hari ini"
          icon={DollarSign}
          bgGradient="bg-gradient-to-r from-blue-500 to-blue-600"
        />
        <SummaryCard
          title="Total Transaksi"
          value={data.stats.totalTransactions.toString()}
          subtitle="Hari ini"
          icon={Package}
          bgGradient="bg-gradient-to-r from-amber-500 to-amber-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesChart data={data.salesData} isLoading={loading} />
        <CategoryPie data={data.categoryData} isLoading={loading} />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TopMenuTable data={data.topMenus} isLoading={loading} />
        <LowStockAlert data={data.lowStockItems} isLoading={loading} />
        <RecentTransactions data={data.recentTransactions} isLoading={loading} />
      </div>
    </div>
  );
}