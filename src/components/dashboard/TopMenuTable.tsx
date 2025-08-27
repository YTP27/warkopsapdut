import { Card } from "../ui/card";
import { Star } from "lucide-react";

interface TopMenu {
  name: string;
  sold: number;
  revenue: number;
}

interface TopMenuTableProps {
  data: TopMenu[];
  isLoading?: boolean;
}

export default function TopMenuTable({ data, isLoading = false }: TopMenuTableProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 font-poppins">
          Menu Terlaris
        </h3>
        <Star className="h-5 w-5 text-amber-500" />
      </div>
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center text-gray-500 py-4 font-poppins">
            Memuat data menu...
          </div>
        ) : data.length > 0 ? (
          data.map((menu, index) => (
            <div 
              key={index} 
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1">
                <p className="font-medium text-gray-900 text-sm font-poppins">
                  {menu.name}
                </p>
                <p className="text-xs text-gray-600 font-poppins">
                  {menu.sold} terjual
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-green-600 text-sm font-poppins">
                  Rp {menu.revenue.toLocaleString()}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-4 font-poppins">
            Belum ada data penjualan
          </p>
        )}
      </div>
    </Card>
  );
}