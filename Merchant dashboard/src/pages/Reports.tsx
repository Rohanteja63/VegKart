import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { DollarSign, ShoppingCart, Users, TrendingUp } from 'lucide-react';

interface ReportStats {
  totalSales: number;
  totalOrders: number;
  totalCustomers: number;
  salesByDate: { date: string; revenue: number; orders: number }[];
  paymentStats: { cod: number; online: number };
  topProducts: { name: string; quantity: number; revenue: number }[];
}

export default function Reports() {
  const { merchant } = useAuth();
  const [stats, setStats] = useState<ReportStats>({
    totalSales: 0,
    totalOrders: 0,
    totalCustomers: 0,
    salesByDate: [],
    paymentStats: { cod: 0, online: 0 },
    topProducts: [],
  });
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<'today' | 'week' | 'month'>('week');

  const fetchReports = async () => {
    if (!merchant) return;

    try {
      const now = new Date();
      let startDate = new Date();

      switch (dateRange) {
        case 'today':
          startDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          startDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          startDate.setMonth(now.getMonth() - 1);
          break;
      }

      const { data: orders } = await supabase
        .from('orders')
        .select('*')
        .eq('merchant_id', merchant.id)
        .gte('created_at', startDate.toISOString());

      const totalSales = orders?.reduce((sum, order) => sum + Number(order.total_amount), 0) || 0;
      const totalOrders = orders?.length || 0;
      const uniqueCustomers = new Set(orders?.map(order => order.customer_phone)).size;

      const codOrders = orders?.filter(o => o.payment_method === 'cod').length || 0;
      const onlineOrders = orders?.filter(o => o.payment_method === 'online').length || 0;

      const salesByDate = [];
      const daysToShow = dateRange === 'today' ? 1 : dateRange === 'week' ? 7 : 30;

      for (let i = daysToShow - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);

        const nextDate = new Date(date);
        nextDate.setDate(nextDate.getDate() + 1);

        const dayOrders = orders?.filter(order => {
          const orderDate = new Date(order.created_at);
          return orderDate >= date && orderDate < nextDate;
        }) || [];

        const dayRevenue = dayOrders.reduce((sum, order) => sum + Number(order.total_amount), 0);

        salesByDate.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          revenue: dayRevenue,
          orders: dayOrders.length,
        });
      }

      const { data: orderItems } = await supabase
        .from('order_items')
        .select('product_name, quantity, subtotal, order_id')
        .in('order_id', orders?.map(o => o.id) || []);

      const productMap = new Map<string, { quantity: number; revenue: number }>();

      orderItems?.forEach(item => {
        const existing = productMap.get(item.product_name) || { quantity: 0, revenue: 0 };
        productMap.set(item.product_name, {
          quantity: existing.quantity + Number(item.quantity),
          revenue: existing.revenue + Number(item.subtotal),
        });
      });

      const topProducts = Array.from(productMap.entries())
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

      setStats({
        totalSales,
        totalOrders,
        totalCustomers: uniqueCustomers,
        salesByDate,
        paymentStats: { cod: codOrders, online: onlineOrders },
        topProducts,
      });
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchReports();
  }, [merchant, dateRange]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  const maxRevenue = Math.max(...stats.salesByDate.map(d => d.revenue), 1);
  const totalPayments = stats.paymentStats.cod + stats.paymentStats.online;
  const codPercentage = totalPayments > 0 ? (stats.paymentStats.cod / totalPayments) * 100 : 0;
  const onlinePercentage = totalPayments > 0 ? (stats.paymentStats.online / totalPayments) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Header with Date Range */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm mb-2">Business Analytics</p>
          <h1 className="text-4xl font-bold text-gray-900">Reports & Analytics</h1>
        </div>

        <div className="flex gap-2 bg-white rounded-xl p-1.5 shadow-sm border border-gray-200">
          {['today', 'week', 'month'].map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range as 'today' | 'week' | 'month')}
              className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                dateRange === range
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 border border-green-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-sm text-green-600 font-medium mb-1">Total Sales</p>
          <p className="text-4xl font-bold text-green-900">₹{stats.totalSales.toFixed(0)}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs font-semibold text-blue-600 bg-white px-2 py-1 rounded-full">{dateRange}</span>
          </div>
          <p className="text-sm text-blue-600 font-medium mb-1">Total Orders</p>
          <p className="text-4xl font-bold text-blue-900">{stats.totalOrders}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-sm text-purple-600 font-medium mb-1">Customers Served</p>
          <p className="text-4xl font-bold text-purple-900">{stats.totalCustomers}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Sales Trend</h2>
          <div className="flex items-end gap-2 h-72">
            {stats.salesByDate.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center group cursor-pointer">
                <div className="w-full flex items-end justify-center relative mb-4" style={{ height: '240px' }}>
                  <div
                    className="w-full bg-gradient-to-t from-green-600 to-emerald-400 rounded-t-xl transition-all duration-200 group-hover:shadow-2xl group-hover:from-green-700 group-hover:to-emerald-500"
                    style={{ height: `${(day.revenue / maxRevenue) * 100}%`, minHeight: '6px' }}
                  >
                    {day.revenue > 0 && (
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2.5 py-1.5 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ₹{day.revenue.toFixed(0)}
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-xs font-semibold text-gray-700">{day.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Distribution */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Methods</h2>
          <div className="flex items-center justify-center h-72">
            <div className="w-full max-w-xs">
              <div className="relative pt-1 mb-8">
                <div className="flex mb-3 items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm font-semibold text-gray-900">Cash on Delivery</span>
                  </div>
                  <span className="text-sm font-bold text-green-600">{codPercentage.toFixed(0)}%</span>
                </div>
                <div className="overflow-hidden h-3 text-xs flex rounded-full bg-gray-200">
                  <div
                    style={{ width: `${codPercentage}%` }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all"
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">{stats.paymentStats.cod} orders</p>
              </div>

              <div className="relative pt-1">
                <div className="flex mb-3 items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm font-semibold text-gray-900">Online Payment</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600">{onlinePercentage.toFixed(0)}%</span>
                </div>
                <div className="overflow-hidden h-3 text-xs flex rounded-full bg-gray-200">
                  <div
                    style={{ width: `${onlinePercentage}%` }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all"
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">{stats.paymentStats.online} orders</p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                <p className="text-sm text-gray-600 font-medium">Total Transactions</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalPayments}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Selling Products</h2>
        {stats.topProducts.length === 0 ? (
          <p className="text-center text-gray-600 py-12">No sales data available</p>
        ) : (
          <div className="space-y-4">
            {stats.topProducts.map((product, index) => {
              const maxQuantity = stats.topProducts[0]?.quantity || 1;
              const percentage = (product.quantity / maxQuantity) * 100;

              return (
                <div key={index} className="group">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-sm font-bold text-white shadow-md">
                        #{index + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.quantity} units sold</p>
                      </div>
                    </div>
                    <p className="text-lg font-bold text-green-600">₹{product.revenue.toFixed(0)}</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2.5 rounded-full transition-all group-hover:shadow-lg"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
