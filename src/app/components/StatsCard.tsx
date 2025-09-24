import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  iconColor?: string;
}

export const StatsCard = ({ title, value, icon: Icon, iconColor = 'text-gray-600' }: StatsCardProps) => {
  return (
    <div className="bg-[#8B1538] rounded-lg p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-white mb-1">{title}</p>
          <p className="text-2xl font-semibold text-white">{value}</p>
        </div>
        <div className={`p-2 ${iconColor}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};