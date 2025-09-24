import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Settings } from 'lucide-react';

interface SellerVerificationChartProps {
  data: {
    verified: number;
    unverified: number;
    verificationRate: number;
  };
}

export const SellerVerificationChart = ({ data }: SellerVerificationChartProps) => {
  const chartData = [
    { name: 'Verified', value: data.verified, color: '#8B1538' },
    { name: 'Unverified', value: data.unverified, color: '#E5E5E5' }
  ];

  const total = data.verified + data.unverified;

  return (
    <div className="bg-white rounded-lg p-6 w-[35vw] h-[40vh] shadow-xl border border-gray-100 ">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Seller Verification</h3>
        <Settings className="w-5 h-5 text-gray-600" />
      </div>
      
      <div className="relative h-48 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-sm text-gray-600">Total</p>
            <p className="text-2xl font-semibold text-[#8B1538]">{total.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#8B1538] rounded-full"></div>
          <span className="text-sm text-gray-600">Verified</span>
          <span className="text-sm font-medium text-[#8B1538] ml-auto">{data.verified.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          <span className="text-sm text-gray-600">Unverified</span>
          <span className="text-sm font-medium text-[#8B1538] ml-auto">{data.unverified.toLocaleString()}</span>
        </div>
        <div className=" border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-600">Verification rate:</span>
            <span className="text-sm font-medium text-[#8B1538] ml-auto">{data.verificationRate}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};