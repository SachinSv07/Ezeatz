import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import adminService from '../../../shared/services/adminService';
import Loading from '../../../shared/components/Loading';
import ErrorMessage from '../../../shared/components/ErrorMessage';
import Modal from '../../../shared/components/Modal';

/**
 * Admin Dashboard - Order queue and management
 */
const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('ACTIVE');
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [pickupCode, setPickupCode] = useState('');
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyError, setVerifyError] = useState(null);
  const [verifySuccess, setVerifySuccess] = useState(null);

  useEffect(() => {
    if (!adminService.isAuthenticated()) {
      navigate('/admin/login');
      return;
    }
    fetchData();
    const interval = setInterval(fetchData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, [selectedFilter]);

  const fetchData = async () => {
    try {
      const [ordersData, statsData] = await Promise.all([
        selectedFilter === 'ACTIVE'
          ? adminService.getOrderQueue()
          : adminService.getAllOrders(selectedFilter),
        adminService.getStats(),
      ]);
      setOrders(ordersData);
      setStats(statsData);
      setError(null);
    } catch (err) {
      setError(err.message);
      if (err.message.includes('authorized') || err.message.includes('token')) {
        adminService.logout();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    adminService.logout();
    navigate('/admin/login');
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      if (newStatus === 'COMPLETED') {
        const confirmed = window.confirm(
          'Mark this order as COMPLETED? This will remove it from the active queue.'
        );
        if (!confirmed) return;
      }
      await adminService.updateOrderStatus(orderId, newStatus);
      await fetchData();
    } catch (err) {
      alert(`Failed to update order: ${err.message}`);
    }
  };

  const handleVerifyPickup = async () => {
    if (!pickupCode.trim()) {
      setVerifyError('Please enter a pickup code');
      return;
    }

    try {
      setVerifyLoading(true);
      setVerifyError(null);
      setVerifySuccess(null);

      const result = await adminService.verifyPickupCode(pickupCode.trim());
      setVerifySuccess('Pickup verified successfully!');
      setPickupCode('');
      await fetchData();

      setTimeout(() => {
        setVerifyModalOpen(false);
        setVerifySuccess(null);
      }, 2000);
    } catch (err) {
      setVerifyError(err.message);
    } finally {
      setVerifyLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      PREPARING: 'bg-blue-100 text-blue-800',
      READY: 'bg-green-100 text-green-800',
      COMPLETED: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getNextStatus = (currentStatus) => {
    const flow = {
      PENDING: 'PREPARING',
      PREPARING: 'READY',
      READY: 'COMPLETED',
    };
    return flow[currentStatus];
  };

  const adminData = adminService.getCurrentAdmin();

  if (loading) return <Loading message="Loading dashboard..." />;
  if (error && !stats) return <ErrorMessage message={error} onRetry={fetchData} />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary-600">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome, {adminData?.name}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/admin/kitchen')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                🍳 Kitchen View
              </button>
              <button
                onClick={() => window.open('/ready', '_blank')}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                📺 Ready Display
              </button>
              <button onClick={handleLogout} className="btn-secondary">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Statistics */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            <div className="card bg-blue-50 border border-blue-200">
              <p className="text-sm text-blue-600 font-medium">Today Orders</p>
              <p className="text-3xl font-bold text-blue-900">{stats.todayOrders}</p>
            </div>
            <div className="card bg-yellow-50 border border-yellow-200">
              <p className="text-sm text-yellow-600 font-medium">Pending</p>
              <p className="text-3xl font-bold text-yellow-900">{stats.pendingOrders}</p>
            </div>
            <div className="card bg-purple-50 border border-purple-200">
              <p className="text-sm text-purple-600 font-medium">Preparing</p>
              <p className="text-3xl font-bold text-purple-900">{stats.preparingOrders}</p>
            </div>
            <div className="card bg-green-50 border border-green-200">
              <p className="text-sm text-green-600 font-medium">Ready</p>
              <p className="text-3xl font-bold text-green-900">{stats.readyOrders}</p>
            </div>
            <div className="card bg-gray-50 border border-gray-200">
              <p className="text-sm text-gray-600 font-medium">Completed</p>
              <p className="text-3xl font-bold text-gray-900">{stats.completedToday}</p>
            </div>
            <div className="card bg-primary-50 border border-primary-200">
              <p className="text-sm text-primary-600 font-medium">Revenue</p>
              <p className="text-2xl font-bold text-primary-900">₹{stats.todayRevenue}</p>
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex gap-2 overflow-x-auto">
            {['ACTIVE', 'PENDING', 'PREPARING', 'READY', 'COMPLETED', 'ALL'].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  selectedFilter === filter
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <svg
              className="mx-auto h-16 w-16 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <p className="text-gray-600 text-lg mt-4">No orders found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  {/* Order Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          Order #{order._id.slice(-6)}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-600">Customer: {order.customerName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary-600">
                          {order.pickupCode}
                        </p>
                        <p className="text-xs text-gray-500">Pickup Code</p>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="bg-gray-50 rounded p-3 mb-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-gray-700">
                            {item.name} × {item.quantity}
                          </span>
                          <span className="font-semibold">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                      <div className="border-t mt-2 pt-2 flex justify-between font-bold">
                        <span>Total</span>
                        <span className="text-primary-600">₹{order.totalAmount}</span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  {/* Actions */}
                  {order.status !== 'COMPLETED' && order.status !== 'CANCELLED' && (
                    <div className="flex flex-col gap-2 md:w-48">
                      {getNextStatus(order.status) && (
                        <button
                          onClick={() => updateStatus(order._id, getNextStatus(order.status))}
                          className="btn-primary w-full"
                        >
                          Mark as {getNextStatus(order.status)}
                        </button>
                      )}
                      {order.status === 'READY' && (
                        <button
                          onClick={() => {
                            setPickupCode(order.pickupCode);
                            setVerifyModalOpen(true);
                          }}
                          className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors w-full"
                        >
                          Verify Pickup
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Verify Pickup Modal */}
      <Modal
        isOpen={verifyModalOpen}
        onClose={() => {
          setVerifyModalOpen(false);
          setPickupCode('');
          setVerifyError(null);
          setVerifySuccess(null);
        }}
        title="Verify Pickup Code"
      >
        <div className="space-y-4">
          {verifySuccess && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-700 text-sm font-semibold">{verifySuccess}</p>
            </div>
          )}

          {verifyError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700 text-sm">{verifyError}</p>
            </div>
          )}

          <div>
            <label htmlFor="pickupCode" className="block text-sm font-medium text-gray-700 mb-2">
              Enter Pickup Code
            </label>
            <input
              type="text"
              id="pickupCode"
              value={pickupCode}
              onChange={(e) => setPickupCode(e.target.value.toUpperCase())}
              placeholder="e.g., ABC12345"
              className="input-field text-lg tracking-wider font-mono"
              disabled={verifyLoading}
              autoFocus
            />
          </div>

          <button
            onClick={handleVerifyPickup}
            disabled={verifyLoading || !pickupCode.trim()}
            className="btn-primary w-full"
          >
            {verifyLoading ? 'Verifying...' : 'Verify & Complete Order'}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminDashboardPage;
