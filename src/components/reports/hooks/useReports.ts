import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

interface ReportStats {
  totalSales: number;
  totalExpenses: number;
  netProfit: number;
  totalTransactions: number;
  averageOrderValue: number;
  salesGrowth: number;
  expenseGrowth: number;
  profitMargin: number;
}

interface SalesData {
  period: string;
  sales: number;
  transactions: number;
}

export function useReports() {
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [expenseData, setExpenseData] = useState<any[]>([]);
  const [profitData, setProfitData] = useState<any[]>([]);
  const [stats, setStats] = useState<ReportStats>({
    totalSales: 0,
    totalExpenses: 0,
    netProfit: 0,
    totalTransactions: 0,
    averageOrderValue: 0,
    salesGrowth: 0,
    expenseGrowth: 0,
    profitMargin: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-8185640a`;

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch reports data
      const [
        salesRes,
        expensesRes,
        statsRes
      ] = await Promise.all([
        fetch(`${baseUrl}/reports/sales`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/reports/expenses`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }),
        fetch(`${baseUrl}/reports/stats`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        })
      ]);

      const [
        salesDataRes,
        expenseDataRes,
        statsDataRes
      ] = await Promise.all([
        salesRes.json(),
        expensesRes.json(),
        statsRes.json()
      ]);

      if (salesDataRes.success) {
        setSalesData(salesDataRes.data);
      }

      if (expenseDataRes.success) {
        setExpenseData(expenseDataRes.data);
      }

      if (statsDataRes.success) {
        setStats(statsDataRes.data);
      }

    } catch (err) {
      console.error('Error fetching reports:', err);
      setError('Gagal memuat laporan');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return {
    salesData,
    expenseData,
    profitData,
    stats,
    loading,
    error,
    refetch: fetchReports
  };
}