import { LayoutDashboard, Package, Users, ShoppingCart, CreditCard } from 'lucide-react';

const navigationItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Package, label: 'Products', active: false },
  { icon: Users, label: 'Sellers', active: false },
  { icon: ShoppingCart, label: 'Orders', active: false },
  { icon: CreditCard, label: 'Payment', active: false },
];

export const Sidebar = () => {
  return (
    <div className="w-64 bg-[#8B1538] text-white flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-[#A91E4C]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
            <div className="text-[#8B1538] text-xl font-bold">CC</div>
          </div>
          <span className="text-lg font-medium">CraftCrest</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6">
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className={`mx-4 mb-2 px-4 py-3 rounded-lg flex items-center gap-3 cursor-pointer transition-colors ${
                item.active 
                  ? 'bg-white text-[#8B1538]' 
                  : 'text-white hover:bg-[#A91E4C]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </div>
          );
        })}
      </nav>
    </div>
  );
};