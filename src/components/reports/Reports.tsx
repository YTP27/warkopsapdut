import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  BarChart3, 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Download,
  RefreshCw,
  AlertCircle,
  Filter
} from 'lucide-react';

import SalesReport from './SalesReport';
import { useReports } from './hooks/useReports';

export default function Reports() {
  const {
    salesData,
    expenseData,
    profitData,
    stats,
    loading,
    error,
    refetch
  } = useReports();

  const [selectedPeriod, setSelectedPeriod] = useState('30days');
  const [showFilters, setShowFilters] = useState(false);

  if (loading) {
    return (
      <div className="p-4 md:p-6 space-y-6 bg-gray-50 min-h-screen font-poppins pt-16 md:pt-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto text-amber-600 mb-4" />
            <p className="text-gray-600">Memuat laporan...</p>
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
    <div className="p-4 md:p-6 space-y-4 md:space-y-6 bg-gray-50 min-h-screen font-poppins pt-16 md:pt-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 font-poppins">
              Laporan
            </h1>
            <p className="text-gray-600 font-poppins text-sm md:text-base">
              Analisis performa bisnis dan laporan keuangan
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Button variant="outline" className="font-poppins">
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Button onClick={refetch} variant="outline" className="font-poppins">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="md:hidden">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="w-full font-poppins"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filter Periode
          </Button>
        </div>
      </div>

      {/* Period Filter */}
      <Card className={`p-4 ${showFilters || 'hidden md:block'}`}>
        <div className="space-y-3 md:space-y-0 md:flex md:items-center md:gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-gray-500" />
            <span className="font-medium text-gray-700 font-poppins">Periode:</span>
          </div>
          <div className="grid grid-cols-2 md:flex gap-2">
            {[
              { value: '7days', label: '7 Hari' },
              { value: '30days', label: '30 Hari' },
              { value: '90days', label: '90 Hari' },
              { value: '1year', label: '1 Tahun' }
            ].map(period => (
              <Button
                key={period.value}
                variant={selectedPeriod === period.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPeriod(period.value)}
                className="font-poppins"
              >
                {period.label}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <Card className="p-4 md:p-6 bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-white/80 font-poppins text-sm">Total Penjualan</p>
              <p className="text-xl md:text-2xl font-bold font-poppins truncate">
                Rp {stats.totalSales.toLocaleString()}
              </p>
              <p className="text-white/80 text-xs md:text-sm font-poppins">
                +{stats.salesGrowth.toFixed(1)}% dari periode sebelumnya
              </p>
            </div>
            <div className="p-2 md:p-3 bg-white/20 rounded-full flex-shrink-0">
              <DollarSign className="h-5 w-5 md:h-6 md:w-6" />
            </div>
          </div>
        </Card>

        <Card className="p-4 md:p-6 bg-gradient-to-r from-red-500 to-red-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-white/80 font-poppins text-sm">Total Pengeluaran</p>
              <p className="text-xl md:text-2xl font-bold font-poppins truncate">
                Rp {stats.totalExpenses.toLocaleString()}
              </p>
              <p className="text-white/80 text-xs md:text-sm font-poppins">
                {stats.expenseGrowth >= 0 ? '+' : ''}{stats.expenseGrowth.toFixed(1)}% dari periode sebelumnya
              </p>
            </div>
            <div className="p-2 md:p-3 bg-white/20 rounded-full flex-shrink-0">
              <BarChart3 className="h-5 w-5 md:h-6 md:w-6" />
            </div>
          </div>
        </Card>

        <Card className="p-4 md:p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-white/80 font-poppins text-sm">Keuntungan Bersih</p>
              <p className="text-xl md:text-2xl font-bold font-poppins truncate">
                Rp {stats.netProfit.toLocaleString()}
              </p>
              <p className="text-white/80 text-xs md:text-sm font-poppins">
                Margin: {stats.profitMargin.toFixed(1)}%
              </p>
            </div>
            <div className="p-2 md:p-3 bg-white/20 rounded-full flex-shrink-0">
              <TrendingUp className="h-5 w-5 md:h-6 md:w-6" />
            </div>
          </div>
        </Card>
      </div>

      {/* Detailed Reports */}
      <Card className="p-4 md:p-6">
        <Tabs defaultValue="sales" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4 md:mb-6">
            <TabsTrigger value="sales" className="font-poppins text-xs md:text-sm">
              <span className="hidden sm:inline">Laporan </span>Penjualan
            </TabsTrigger>
            <TabsTrigger value="expenses" className="font-poppins text-xs md:text-sm">
              <span className="hidden sm:inline">Laporan </span>Pengeluaran
            </TabsTrigger>
            <TabsTrigger value="profit" className="font-poppins text-xs md:text-sm">
              <span className="hidden sm:inline">Analisis </span>Keuntungan
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="sales" className="mt-4 md:mt-6">
            <SalesReport
              data={salesData}
              totalSales={stats.totalSales}
              totalTransactions={stats.totalTransactions}
              averageOrder={stats.averageOrderValue}
              growth={stats.salesGrowth}
              loading={loading}
            />
          </TabsContent>
          
          <TabsContent value="expenses" className="mt-4 md:mt-6">
            <div className="space-y-6">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 font-poppins">
                Laporan Pengeluaran
              </h2>
              <div className="text-center py-12">
                <p className="text-gray-500 font-poppins">
                  Laporan pengeluaran detail akan segera hadir...
                </p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="profit" className="mt-4 md:mt-6">
            <div className="space-y-6">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 font-poppins">
                Analisis Keuntungan
              </h2>
              <div className="text-center py-12">
                <p className="text-gray-500 font-poppins">
                  Analisis keuntungan detail akan segera hadir...
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}