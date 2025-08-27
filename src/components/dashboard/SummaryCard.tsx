import { Card } from "../ui/card";
import { LucideIcon } from "lucide-react";

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  bgGradient: string;
  iconBg?: string;
}

export default function SummaryCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  bgGradient,
  iconBg = "bg-white/20"
}: SummaryCardProps) {
  return (
    <Card className={`p-6 ${bgGradient} text-white`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/80 text-sm font-medium font-poppins">
            {title}
          </p>
          <p className="text-2xl font-bold font-poppins">
            {value}
          </p>
          <p className="text-white/80 text-xs mt-1 font-poppins">
            {subtitle}
          </p>
        </div>
        <div className={`${iconBg} p-3 rounded-full`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
}