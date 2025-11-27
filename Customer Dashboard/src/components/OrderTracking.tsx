import { Package, Truck, CheckCircle, XCircle } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackingProps {
  orders: Order[];
}

export default function OrderTracking({ orders }: OrderTrackingProps) {
  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'In Progress':
        return <Truck className="w-5 h-5 text-blue-600" />;
      case 'Cancelled':
        return <XCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'In Progress':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
    }
  };

  return (
    <section className="py-12 bg-white" id="orders">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Recent Orders
            </h2>
            <p className="text-gray-600">
              Track your orders and view delivery status
            </p>
          </div>
          <button className="hidden md:block px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition">
            View All Orders
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-2xl">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No orders yet</h3>
            <p className="text-gray-500">Start shopping to see your orders here</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-green-200 hover:shadow-lg transition">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-gray-600" />
                    <span className="font-semibold text-gray-900">
                      {order.id}
                    </span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                <div className="text-sm text-gray-600 mb-4">
                  Ordered on {new Date(order.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>

                <div className="space-y-2 mb-4">
                  {order.items.slice(0, 2).map((item, index) => (
                    <div key={index} className="text-sm">
                      <span className="text-gray-700">{item.product.name}</span>
                      <span className="text-gray-500"> × {item.quantity}</span>
                    </div>
                  ))}
                  {order.items.length > 2 && (
                    <div className="text-sm text-gray-500">
                      +{order.items.length - 2} more items
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-600">Total Amount</span>
                  <span className="text-lg font-bold text-green-600">
                    ₹{order.total}
                  </span>
                </div>

                <button className="w-full mt-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold rounded-xl transition flex items-center justify-center gap-2">
                  {getStatusIcon(order.status)}
                  <span>Track Order</span>
                </button>
              </div>
            ))}
          </div>
        )}

        <button className="md:hidden w-full mt-6 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition">
          View All Orders
        </button>
      </div>
    </section>
  );
}
