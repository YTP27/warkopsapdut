import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { AlertTriangle } from "lucide-react";

interface LowStockItem {
  name: string;
  stock: number;
}

interface LowStockAlertProps {
  data: LowStockItem[];
  isLoading?: boolean;
}

export default function LowStockAlert({ data, isLoading = false }: LowStockAlertProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 font-poppins">
          Stok Menipis
        </h3>
        <AlertTriangle className="h-5 w-5 text-red-500" />
      </div>
      <div className="space-y-3">
        {isLoading ? (
          <div className="text-center text-gray-500 py-4 font-poppins">
            Memuat data stok...
          </div>
        ) : data.length > 0 ? (
          data.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100 hover:bg-red-100 transition-colors"
            >
              <p className="font-medium text-gray-900 text-sm font-poppins">
                {item.name}
              </p>
              <Badge variant="destructive" className="text-xs font-poppins">
                {item.stock} tersisa
              </Badge>
            </div>
          ))
        ) : (
          <p className="text-green-600 text-center py-4 font-poppins">
            Semua stok aman!
          </p>
        )}
      </div>
      {data.length > 0 && (
        <button className="w-full mt-4 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium font-poppins">
          Lihat Semua Stok
        </button>
      )}
    </Card>
  );
}