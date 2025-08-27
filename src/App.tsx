import { useState, useEffect } from 'react';
import Sidebar from './components/sidebar/Sidebar';
import Dashboard from './components/dashboard/Dashboard';
import POS from './components/pos/POS';
import MenuManagement from './components/menu/MenuManagement';
import FinanceManagement from './components/finance/FinanceManagement';
import Reports from './components/reports/Reports';
import Settings from './components/settings/Settings';
import UserManagement from './components/users/UserManagement';
import { useInitializeData } from './components/hooks/useInitializeData';
import { RefreshCw } from 'lucide-react';

export default function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const { isInitialized, isInitializing } = useInitializeData();

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <Dashboard />;
      case 'pos':
        return <POS />;
      case 'menu':
        return <MenuManagement />;
      case 'finance':
        return <FinanceManagement />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      case 'users':
        return <UserManagement />;
      default:
        return <Dashboard />;
    }
  };

  // Show loading screen while initializing data
  if (isInitializing) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <RefreshCw className="h-12 w-12 animate-spin mx-auto text-amber-600 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2 font-poppins">
            Menginisialisasi Aplikasi
          </h2>
          <p className="text-gray-600 font-poppins">
            Menyiapkan data awal untuk sistem manajemen warung kopi...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-72">
        <main className="flex-1">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}