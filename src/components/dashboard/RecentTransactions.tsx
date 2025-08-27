import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

interface Transaction {
  id: string;
  time: string;
  items: string;
  total: number;
  payment: string;
}

interface RecentTransactionsProps {
  data: Transaction[];
  isLoading?: boolean;
}

export default function RecentTransactions({ data, isLoading = false }: RecentTransactionsProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 font-poppins">
        Transaksi Terbaru
      </h3>
      <div className="space-y-3">
        {isLoading ? (
          <div className="text-center text-gray-500 py-4 font-poppins">
            Memuat transaksi...
          </div>
        ) : data.length > 0 ? (
          data.map((transaction, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-gray-900 text-sm font-poppins">
                  {transaction.id}
                </span>
                <span className="text-xs text-gray-600 font-poppins">
                  {transaction.time}
                </span>
              </div>
              <p className="text-xs text-gray-600 mb-2 font-poppins">
                {transaction.items}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-green-600 text-sm font-poppins">
                  Rp {transaction.total.toLocaleString()}
                </span>
                <Badge variant="secondary" className="text-xs font-poppins">
                  {transaction.payment}
                </Badge>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-4 font-poppins">
            Belum ada transaksi hari ini
          </p>
        )}
      </div>
    </Card>
  );
}