import { useState, useEffect } from 'react';
import adminService from '../../../shared/services/adminService';
import Loading from '../../../shared/components/Loading';

/**
 * Ready Orders Display Screen - TV/Tablet Friendly
 * Shows last 3-5 orders with status READY
 * Large pickup codes for students to identify
 */
const ReadyOrdersDisplayPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    fetchReadyOrders();
    const interval = setInterval(fetchReadyOrders, 4000); // Refresh every 4 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchReadyOrders = async () => {
    try {
      const data = await adminService.getReadyOrders(5);
      setOrders(data);
      setLastUpdate(new Date());
      setLoading(false);
    } catch (err) {
      console.error('Error fetching ready orders:', err);
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading message="Loading ready orders..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-orange-800 to-orange-900 p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold text-white mb-2">Ready for Pickup</h1>
        <p className="text-2xl text-orange-100">
          Last updated: {lastUpdate.toLocaleTimeString()}
        </p>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {orders.length === 0 ? (
          <div className="col-span-full text-center py-24">
            <p className="text-4xl text-orange-100 font-light">No ready orders</p>
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center min-h-72"
            >
              {/* Pickup Code - Large and Bold */}
              <div className="mb-6 text-center">
                <p className="text-lg text-gray-600 font-semibold mb-3">Pickup Code</p>
                <p className="text-8xl font-black text-orange-600 tracking-wider leading-tight">
                  {order.pickupCode}
                </p>
              </div>

              {/* Customer Name */}
              <div className="text-center mb-6 border-t pt-6 w-full">
                <p className="text-sm text-gray-500">Customer</p>
                <p className="text-2xl font-bold text-gray-800">{order.customerName}</p>
              </div>

              {/* Items Summary */}
              <div className="text-center text-sm text-gray-600 bg-orange-50 rounded-lg p-4 w-full">
                <p className="font-semibold text-gray-700 mb-2">Items ({order.items.length})</p>
                <div className="space-y-1">
                  {order.items.map((item, idx) => (
                    <p key={idx} className="text-gray-600">
                      {item.name} × {item.quantity}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="text-center mt-16 text-orange-100 text-sm">
        <p>This screen auto-refreshes every 4 seconds</p>
      </div>
    </div>
  );
};

export default ReadyOrdersDisplayPage;
