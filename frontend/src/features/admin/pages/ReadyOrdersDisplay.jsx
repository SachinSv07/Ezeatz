import { useState, useEffect } from 'react';
import api from '../../../shared/services/api';

/**
 * Ready Orders Display Screen
 * Public screen showing READY pickup codes for students to identify their orders
 * Auto-refreshes every 3 seconds
 */
const ReadyOrdersDisplay = () => {
  const [readyOrders, setReadyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReadyOrders();
    const interval = setInterval(fetchReadyOrders, 3000); // Refresh every 3 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchReadyOrders = async () => {
    try {
      const response = await api.get('/admin/orders/ready-display');
      setReadyOrders(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
        <div className="text-white text-xl">Connection Error</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold text-white mb-4">READY ORDERS</h1>
        <p className="text-2xl text-primary-100">Please collect your order</p>
      </div>

      {/* Ready Orders Grid */}
      {readyOrders.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-white text-3xl font-semibold">No orders ready at the moment</div>
          <p className="text-primary-100 text-xl mt-4">Please wait, orders will appear here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {readyOrders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-200"
            >
              {/* Pickup Code - Large and Prominent */}
              <div className="text-center mb-6">
                <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl py-8 px-6 mb-4">
                  <p className="text-2xl font-semibold mb-2">PICKUP CODE</p>
                  <p className="text-7xl font-bold tracking-wider">{order.pickupCode}</p>
                </div>
              </div>

              {/* Customer Name */}
              <div className="text-center mb-4">
                <p className="text-gray-600 text-lg font-medium">Customer</p>
                <p className="text-2xl font-bold text-gray-900">{order.customerName}</p>
              </div>

              {/* Order Items */}
              <div className="border-t pt-4">
                <p className="text-gray-600 text-sm font-semibold mb-2">Items:</p>
                <div className="space-y-1">
                  {order.items.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="text-gray-700 text-sm flex justify-between">
                      <span>{item.name}</span>
                      <span className="font-semibold">×{item.quantity}</span>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <p className="text-gray-500 text-xs">+{order.items.length - 3} more items</p>
                  )}
                </div>
              </div>

              {/* Animated Pulse Indicator */}
              <div className="mt-6 flex items-center justify-center">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-600 font-semibold text-sm">READY FOR PICKUP</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer Note */}
      <div className="text-center mt-12">
        <p className="text-primary-100 text-lg">
          Please check your pickup code and collect your order from the counter
        </p>
      </div>
    </div>
  );
};

export default ReadyOrdersDisplay;
