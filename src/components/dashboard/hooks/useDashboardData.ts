import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

interface DashboardStats {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  totalTransactions: number;
}

interface SalesData {
  name: string;
  value: number;
}

interface TopMenu {
  name: string;
  sold: number;
  revenue: number;
}

interface LowStockItem {
  name: string;
  stock: number;
}

interface CategoryData {
  name: string;
  value: number;
  color: string;
}

interface Transaction {
  id: string;
  time: string;
  items: string;
  total: number;
  payment: string;
}

interface DashboardData {
  stats: DashboardStats;
  salesData: SalesData[];
  topMenus: TopMenu[];
  lowStockItems: LowStockItem[];
  categoryData: CategoryData[];
  recentTransactions: Transaction[];
}

export function useDashboardData() {
  const [data, setData] = useState<DashboardData>({
    stats: {
      totalIncome: 0,
      totalExpenses: 0,
      netProfit: 0,
      totalTransactions: 0
    },
    salesData: [],
    topMenus: [],
    lowStockItems: [],
    categoryData: [],
    recentTransactions: []
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-8185640a`;

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Initialize sample data first
      await fetch(`${baseUrl}/init-sample-data`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json'
        }
      });

      // Fetch all dashboard data
      const [
        statsRes,
        salesRes,
        topMenusRes,
        lowStockRes,
        categoryRes,
        transactionsRes
      ] = await Promise.all([
        fetch(`${baseUrl}/dashboard/stats`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/weekly-sales`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/top-menus`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/low-stock`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/category-distribution`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/dashboard/recent-transactions`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        })
      ]);

      const [
        statsData, 
        salesDataRes, 
        topMenusData, 
        lowStockData, 
        categoryDataRes, 
        transactionsData
      ] = await Promise.all([
        statsRes.json(),
        salesRes.json(),
        topMenusRes.json(),
        lowStockRes.json(),
        categoryRes.json(),
        transactionsRes.json()
      ]);

      setData({
        stats: statsData.success ? statsData.data : data.stats,
        salesData: salesDataRes.success ? salesDataRes.data : data.salesData,
        topMenus: topMenusData.success ? topMenusData.data : data.topMenus,
        lowStockItems: lowStockData.success ? lowStockData.data : data.lowStockItems,
        categoryData: categoryDataRes.success ? categoryDataRes.data : data.categoryData,
        recentTransactions: transactionsData.success ? transactionsData.data : data.recentTransactions
      });

    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Gagal memuat data dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchDashboardData
  };
}