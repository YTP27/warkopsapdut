import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { TrendingUp, TrendingDown, DollarSign, Package } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

interface SalesData {
  period: string;
  sales: number;
  transactions: number;
}

interface SalesReportProps {
  data: SalesData[];
  totalSales: number;
  totalTransactions: number;
  averageOrder: number;
  growth: number;
  loading?: boolean;
}

export default function SalesReport({
  data,
  totalSales,
  totalTransactions,
  averageOrder,
  growth,
  loading = false
}: SalesReportProps) {
  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900 font-poppins">
          Laporan Penjualan
        </h2>
        <div className="text-center py-12">
          <p className="text-gray-500 font-poppins">Memuat laporan penjualan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 font-poppins">
        Laporan Penjualan
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-poppins">Total Penjualan</p>
              <p className="text-xl font-bold text-green-600 font-poppins">
                Rp {totalSales.toLocaleString()}
              </p>
            </div>
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-poppins">Total Transaksi</p>
              <p className="text-xl font-bold text-blue-600 font-poppins">
                {totalTransactions}
              </p>
            </div>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-poppins">Rata-rata Order</p>
              <p className="text-xl font-bold text-purple-600 font-poppins">
                Rp {averageOrder.toLocaleString()}
              </p>
            </div>
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-poppins">Pertumbuhan</p>
              <p className={`text-xl font-bold font-poppins ${growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {growth >= 0 ? '+' : ''}{growth.toFixed(1)}%
              </p>
            </div>
            <div className={`p-2 rounded-lg ${growth >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
              {growth >= 0 ? (
                <TrendingUp className={`h-5 w-5 ${growth >= 0 ? 'text-green-600' : 'text-red-600'}`} />
              ) : (
                <TrendingDown className="h-5 w-5 text-red-600" />
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 font-poppins">
              Tren Penjualan
            </h3>
            <Badge variant="outline" className="text-green-600 border-green-600 font-poppins">
              30 Hari Terakhir
            </Badge>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="period" 
                  stroke="#666" 
                  style={{ fontFamily: 'Poppins' }}
                />
                <YAxis 
                  stroke="#666" 
                  style={{ fontFamily: 'Poppins' }}
                />
                <Tooltip 
                  formatter={(value) => [`Rp ${value.toLocaleString()}`, 'Penjualan']}
                  labelStyle={{ color: '#666', fontFamily: 'Poppins' }}
                  contentStyle={{ fontFamily: 'Poppins' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  activeDot={{ r: 6, fill: '#059669' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 font-poppins">
              Volume Transaksi
            </h3>
            <Badge variant="outline" className="text-blue-600 border-blue-600 font-poppins">
              30 Hari Terakhir
            </Badge>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="period" 
                  stroke="#666" 
                  style={{ fontFamily: 'Poppins' }}
                />
                <YAxis 
                  stroke="#666" 
                  style={{ fontFamily: 'Poppins' }}
                />
                <Tooltip 
                  formatter={(value) => [value, 'Transaksi']}
                  labelStyle={{ color: '#666', fontFamily: 'Poppins' }}
                  contentStyle={{ fontFamily: 'Poppins' }}
                />
                <Bar 
                  dataKey="transactions" 
                  fill="#3B82F6" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}