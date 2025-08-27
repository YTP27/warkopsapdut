import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { TrendingUp } from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

interface SalesData {
  name: string;
  value: number;
}

interface SalesChartProps {
  data: SalesData[];
  isLoading?: boolean;
}

export default function SalesChart({ data, isLoading = false }: SalesChartProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 font-poppins">
          Grafik Penjualan Mingguan
        </h3>
        <Badge variant="outline" className="text-green-600 border-green-600">
          <TrendingUp className="h-3 w-3 mr-1" />
          {isLoading ? "Loading..." : "Live Data"}
        </Badge>
      </div>
      <div className="h-80">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-500 font-poppins">Memuat data grafik...</div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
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
                dataKey="value" 
                stroke="#8B4513" 
                strokeWidth={3}
                activeDot={{ r: 6, fill: '#D2691E' }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}