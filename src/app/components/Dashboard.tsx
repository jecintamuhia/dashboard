'use client'
import { TrendingUp, ShoppingCart, UserCheck } from 'lucide-react';
import { useDashboardData } from '../hooks/useDashboardData';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { StatsCard } from './StatsCard';
import { SalesTrendsChart } from './SalesTrendsChart';
import { SellerVerificationChart } from './SellerVerificationChart';
import { ProductCategories } from './ProductCategories';
import { PerformanceStats } from './PerformanceStats';

export const Dashboard = () => {
  const { data, loading, error } = useDashboardData();

  if (loading) {
    return (
      <div className=" flex-1 p-8 bg-[#F5E8D8]">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-48 mb-8"></div>
          <div className="grid grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-300 h-32 rounded-lg"></div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-300 h-80 rounded-lg"></div>
            <div className="bg-gray-300 h-80 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex-1 p-8 bg-[#F5F1EB] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-2">Error loading dashboard data</p>
          <p className="text-gray-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-8 bg-[#f0e5e6] overflow-auto ">
      <h1 className="text-3xl font-semibold text-gray-900 mb-8">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 w-[70vw] md:grid-cols-3 bg-[] gap-10 mb-8">
        <StatsCard
          title="Total Sales"
          value={formatCurrency(data.totalSales)}
          icon={TrendingUp}
          iconColor="text-white"
          
        />
        <StatsCard
          title="Total Orders"
          value={`${formatNumber(data.totalOrders)} Orders`}
          icon={ShoppingCart}
          iconColor="text-white"
        />
        <StatsCard
          title="Verified Sellers"
          value={`${formatNumber(data.verifiedSellers)} Sellers`}
          icon={UserCheck}
          iconColor="text-white"
          
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <SalesTrendsChart data={data.salesTrends} />
        <SellerVerificationChart data={data.sellerVerification} />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProductCategories data={data.productCategories} />
        <PerformanceStats data={data.performanceStats} />
      </div>
    </div>
  );
};