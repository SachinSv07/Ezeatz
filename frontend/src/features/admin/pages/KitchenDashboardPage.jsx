import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import adminService from '../../../shared/services/adminService';
import Loading from '../../../shared/components/Loading';

/**
 * Kitchen Staff View - Simplified dashboard for cooks and helpers
 * Large cards, minimal controls, focused on current items being prepared
 */
const KitchenDashboardPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!adminService.isAuthenticated()) {
      navigate('/admin/login');
      return;
    }
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await adminService.getOrderQueue();
      setOrders(data);
      setError(null);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await adminService.updateOrderStatus(orderId, newStatus);
      await fetchOrders();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 border-yellow-400 text-yellow-900',
      PREPARING: 'bg-blue-100 border-blue-400 text-blue-900',
      READY: 'bg-green-100 border-green-400 text-green-900',
    };
    return colors[status] || 'bg-gray-100';
  };

  const getStatusBgButton = (status) => {
    const colors = {
      PENDING: 'bg-yellow-600 hover:bg-yellow-700',
      PREPARING: 'bg-blue-600 hover:bg-blue-700',
      READY: 'bg-green-600 hover:bg-green-700',
    };
    return colors[status] || 'bg-gray-600';
  };

  const getNextStatus = (currentStatus) => {
    const flow = {
      PENDING: 'PREPARING',
      PREPARING: 'READY',
      READY: 'COMPLETED',
    };
    return flow[currentStatus];
  };

  if (loading) return <Loading message="Loading kitchen orders..." />;

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-black border-b-4 border-orange-600 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1 className="text-4xl font-bold text-white">🍳 Kitchen Station</h1>
            <p className="text-xl text-orange-400 mt-1">{orders.length} orders active</p>
          </div>
          <button
            onClick={() => {
              adminService.logout();
              navigate('/admin/login');
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold text-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Orders Grid - Large Cards */}
      <div className="p-6 max-w-7xl mx-auto">
        {orders.length === 0 ? (
          <div className="bg-gray-800 border-4 border-gray-700 rounded-2xl p-12 text-center">
            <p className="text-3xl text-gray-400 font-light">No active orders</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className={`rounded-2xl border-4 p-6 ${getStatusColor(order.status)}`}
              >
                {/* Pickup Code */}
                <div className="mb-6 text-center pb-6 border-b-2 border-current border-opacity-30">
                  <p className="text-sm font-semibold opacity-75 mb-2">Pickup Code</p>
                  <p className="text-5xl font-black tracking-wider">{order.pickupCode}</p>
                </div>

                {/* Items */}
                <div className="mb-6">
                  <p className="font-bold mb-3 text-lg">Items:</p>
                  <div className="space-y-2 bg-white bg-opacity-40 rounded-lg p-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="font-semibold">{item.name}</span>
                        <span className="text-2xl font-bold">× {item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div className="mb-6 text-center">
                  <p className="text-sm font-semibold opacity-75 mb-2">Current Status</p>
                  <p className="text-2xl font-bold">{order.status}</p>
                </div>

                {/* Control Button */}
                {order.status !== 'COMPLETED' && getNextStatus(order.status) && (
                  <button
                    onClick={() => handleStatusChange(order._id, getNextStatus(order.status))}
                    className={`w-full text-white font-bold text-xl py-4 rounded-lg transition-colors ${getStatusBgButton(
                      order.status
                    )}`}
                  >
                    Mark as {getNextStatus(order.status)}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info Footer */}
      <div className="text-center py-6 text-gray-500 text-sm">
        <p>This screen auto-refreshes every 5 seconds</p>
      </div>
    </div>
  );
};

export default KitchenDashboardPage;
