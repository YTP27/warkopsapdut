import { useState } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Coffee, 
  Wallet, 
  BarChart3, 
  Settings, 
  Users, 
  Menu,
  X
} from 'lucide-react';
import { Button } from './ui/button';
import logoImage from 'figma:asset/78e19cfc4cfefbb546bb78a0b47e4a00818d1b48.png';

interface SidebarProps {
  activeMenu: string;
  onMenuChange: (menu: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pos', label: 'POS (Kasir)', icon: ShoppingCart },
  { id: 'menu', label: 'Manajemen Menu', icon: Coffee },
  { id: 'finance', label: 'Manajemen Keuangan', icon: Wallet },
  { id: 'reports', label: 'Laporan', icon: BarChart3 },
  { id: 'settings', label: 'Pengaturan', icon: Settings },
  { id: 'users', label: 'Manajemen Pengguna', icon: Users },
];

export function Sidebar({ activeMenu, onMenuChange }: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Menu Button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden bg-white shadow-md"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="flex items-center justify-center p-6 border-b border-gray-100">
            <img 
              src={logoImage} 
              alt="Teras Kopi & Food" 
              className="h-16 w-16 object-contain"
            />
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onMenuChange(item.id);
                    setIsMobileOpen(false);
                  }}
                  className={`
                    w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 group
                    ${isActive 
                      ? 'bg-amber-50 text-amber-700 border border-amber-200' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                >
                  <Icon className={`
                    h-5 w-5 mr-3 transition-colors
                    ${isActive ? 'text-amber-600' : 'text-gray-500 group-hover:text-gray-700'}
                  `} />
                  <span className="font-poppins font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Section */}
          <div className="p-4 border-t border-gray-100">
            <div className="text-center text-xs text-gray-500 font-poppins">
              © 2024 Teras Kopi & Food
            </div>
          </div>
        </div>
      </div>
    </>
  );
}