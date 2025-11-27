import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { ShoppingCart, DollarSign, Package, AlertTriangle } from 'lucide-react';

interface DashboardStats {
  ordersToday: number;
  revenueToday: number;
  totalProducts: number;
  lowStockCount: number;
  last7Days: { date: string; revenue: number }[];
}

export default function Dashboard() {
  const { merchant, refreshMerchant } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    ordersToday: 0,
    revenueToday: 0,
    totalProducts: 0,
    lowStockCount: 0,
    last7Days: [],
  });
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchStats = async () => {
    if (!merchant) return;

    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const { data: orders } = await supabase
        .from('orders')
        .select('total_amount, created_at')
        .eq('merchant_id', merchant.id);

      const ordersToday = orders?.filter(
        (order) => new Date(order.created_at) >= today
      ).length || 0;

      const revenueToday = orders
        ?.filter((order) => new Date(order.created_at) >= today)
        .reduce((sum, order) => sum + Number(order.total_amount), 0) || 0;

      const { count: totalProducts } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('merchant_id', merchant.id);

      const { count: lowStockCount } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('merchant_id', merchant.id)
        .eq('status', 'low_stock');

      const last7Days = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);

        const nextDate = new Date(date);
        nextDate.setDate(nextDate.getDate() + 1);

        const dayRevenue = orders
          ?.filter((order) => {
            const orderDate = new Date(order.created_at);
            return orderDate >= date && orderDate < nextDate;
          })
          .reduce((sum, order) => sum + Number(order.total_amount), 0) || 0;

        last7Days.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          revenue: dayRevenue,
        });
      }

      setStats({
        ordersToday,
        revenueToday,
        totalProducts: totalProducts || 0,
        lowStockCount: lowStockCount || 0,
        last7Days,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [merchant]);

  const toggleShopStatus = async () => {
    if (!merchant) return;

    setUpdatingStatus(true);
    try {
      const newStatus = merchant.shop_status === 'open' ? 'closed' : 'open';
      const { error } = await supabase
        .from('merchants')
        .update({ shop_status: newStatus })
        .eq('id', merchant.id);

      if (error) throw error;
      await refreshMerchant();
    } catch (error) {
      console.error('Error updating shop status:', error);
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  const maxRevenue = Math.max(...stats.last7Days.map(d => d.revenue), 1);

  return (
    <div className="space-y-8">
      {/* Hero Banner with Vegetable Background */}
      <div
        className="relative overflow-hidden rounded-3xl shadow-xl h-48 md:h-56 lg:h-64"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 300%22%3E%3Cdefs%3E%3ClinearGradient id=%22grad%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22%3E%3Cstop offset=%220%25%22 style=%22stop-color:%2310b981%22/%3E%3Cstop offset=%22100%25%22 style=%22stop-color:%2309a368%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=%22url(%23grad)%22 width=%221200%22 height=%22300%22/%3E%3C/svg%3E")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 via-emerald-500/70 to-green-500/60 backdrop-blur-sm"></div>

        {/* Decorative vegetable elements using CSS */}
        <div className="absolute top-0 right-0 w-40 h-40 opacity-20">
          <svg viewBox="0 0 100 100" className="w-full h-full text-green-300">
            <circle cx="50" cy="50" r="45" fill="currentColor" opacity="0.3" />
          </svg>
        </div>
        <div className="absolute bottom-0 left-10 w-32 h-32 opacity-15">
          <svg viewBox="0 0 100 100" className="w-full h-full text-white">
            <path d="M50 10 L80 90 L20 90 Z" fill="currentColor" />
          </svg>
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Welcome to VegKart</h1>
            <p className="text-lg md:text-xl text-green-50 font-medium">Manage your fresh produce business efficiently</p>
          </div>

          {/* Bottom section with status button */}
          <div className="flex items-end justify-between">
            <div className="text-white text-sm md:text-base">
              <p className="opacity-90">Shop Status</p>
              <p className="font-semibold mt-1">{merchant?.shop_name}</p>
            </div>

            <button
              onClick={toggleShopStatus}
              disabled={updatingStatus}
              className={`px-6 md:px-8 py-2.5 md:py-3 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg ${
                merchant?.shop_status === 'open'
                  ? 'bg-white text-green-600 hover:bg-green-50'
                  : 'bg-red-500 text-white hover:bg-red-600'
              } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
            >
              {merchant?.shop_status === 'open' ? '✓ Open' : '✕ Closed'}
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Orders Today */}
        <div className="group relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-sm border border-green-200 hover:shadow-lg transition-all hover:scale-105 transform">
          <div className="absolute top-0 right-0 w-24 h-24 bg-green-100 rounded-full mix-blend-multiply filter blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-green-700 mb-1">Orders Today</p>
              <p className="text-4xl font-bold text-green-900">{stats.ordersToday}</p>
              <p className="text-xs text-green-600 mt-2 font-medium">Today's activity</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform">
              <ShoppingCart className="w-7 h-7 text-white" />
            </div>
          </div>
        </div>

        {/* Revenue Today */}
        <div className="group relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 shadow-sm border border-blue-200 hover:shadow-lg transition-all hover:scale-105 transform">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-full mix-blend-multiply filter blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-700 mb-1">Revenue Today</p>
              <p className="text-4xl font-bold text-blue-900">₹{stats.revenueToday.toFixed(0)}</p>
              <p className="text-xs text-blue-600 mt-2 font-medium">Current day</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-600 flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform">
              <DollarSign className="w-7 h-7 text-white" />
            </div>
          </div>
        </div>

        {/* Total Products */}
        <div className="group relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 shadow-sm border border-purple-200 hover:shadow-lg transition-all hover:scale-105 transform">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100 rounded-full mix-blend-multiply filter blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-purple-700 mb-1">Total Products</p>
              <p className="text-4xl font-bold text-purple-900">{stats.totalProducts}</p>
              <p className="text-xs text-purple-600 mt-2 font-medium">In inventory</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform">
              <Package className="w-7 h-7 text-white" />
            </div>
          </div>
        </div>

        {/* Stock Alerts */}
        <div className="group relative bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 shadow-sm border border-orange-200 hover:shadow-lg transition-all hover:scale-105 transform">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-full mix-blend-multiply filter blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-orange-700 mb-1">Stock Alerts</p>
              <p className="text-4xl font-bold text-orange-900">{stats.lowStockCount}</p>
              <p className="text-xs text-orange-600 mt-2 font-medium">Low inventory</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-red-600 flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Revenue Last 7 Days</h2>
            <p className="text-sm text-gray-600 mt-1">Daily sales performance</p>
          </div>
          <div className="px-4 py-2 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm font-semibold text-green-700">Total: ₹{stats.last7Days.reduce((sum, day) => sum + day.revenue, 0).toFixed(0)}</p>
          </div>
        </div>

        <div className="flex items-end gap-3 h-72">
          {stats.last7Days.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center group cursor-pointer">
              <div className="w-full flex items-end justify-center relative mb-3" style={{ height: '240px' }}>
                <div
                  className="w-full bg-gradient-to-t from-green-600 to-emerald-400 rounded-t-2xl transition-all duration-300 group-hover:shadow-2xl group-hover:from-green-700 group-hover:to-emerald-500 relative"
                  style={{ height: `${(day.revenue / maxRevenue) * 100}%`, minHeight: '8px' }}
                >
                  {day.revenue > 0 && (
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                      ₹{day.revenue.toFixed(0)}
                    </div>
                  )}
                </div>
              </div>
              <p className="text-sm font-semibold text-gray-700">{day.date}</p>
              <p className="text-xs text-gray-500 mt-1">₹{day.revenue.toFixed(0)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
