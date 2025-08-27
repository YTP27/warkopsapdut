import { Card } from "../ui/card";
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

interface CategoryData {
  name: string;
  value: number;
  color: string;
}

interface CategoryPieProps {
  data: CategoryData[];
  isLoading?: boolean;
}

export default function CategoryPie({ data, isLoading = false }: CategoryPieProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 font-poppins">
        Perbandingan Kategori
      </h3>
      <div className="h-80 flex items-center justify-center">
        {isLoading ? (
          <div className="text-gray-500 font-poppins">Memuat data kategori...</div>
        ) : data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                dataKey="value"
                startAngle={90}
                endAngle={450}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => [`${value}%`, 'Persentase']}
                contentStyle={{ fontFamily: 'Poppins' }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 font-poppins">Belum ada data kategori</p>
        )}
      </div>
      {data.length > 0 && (
        <div className="flex justify-center space-x-6 mt-4">
          {data.map((entry, index) => (
            <div key={index} className="flex items-center">
              <div 
                className="w-3 h-3 rounded-full mr-2" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-gray-600 font-poppins">
                {entry.name} ({entry.value}%)
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}