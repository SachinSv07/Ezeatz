import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import orderService from '../../../shared/services/orderService';
import Loading from '../../../shared/components/Loading';
import ErrorMessage from '../../../shared/components/ErrorMessage';

/**
 * Order Success page - displays pickup code and order details
 */
const OrderSuccessPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const data = await orderService.getOrderById(orderId);
      setOrder(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      PREPARING: 'bg-blue-100 text-blue-800 border-blue-300',
      READY: 'bg-green-100 text-green-800 border-green-300',
      COMPLETED: 'bg-gray-100 text-gray-800 border-gray-300',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getStatusMessage = (status) => {
    const messages = {
      PENDING: 'Your order has been received and will be prepared soon.',
      PREPARING: 'Your order is being prepared by our staff.',
      READY: 'Your order is ready for pickup!',
      COMPLETED: 'This order has been completed.',
    };
    return messages[status] || 'Order status unknown';
  };

  if (loading) return <Loading message="Loading order details..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchOrder} />;
  if (!order) return <ErrorMessage message="Order not found" />;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Order Placed Successfully!</h1>
          <p className="text-gray-600 mt-2">Thank you for your order</p>
        </div>

        {/* Pickup Code */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6 text-center">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Your Pickup Code</h2>
          <div className="bg-primary-50 border-4 border-primary-600 rounded-lg p-6 mb-4">
            <p className="text-6xl font-bold text-primary-600 tracking-wider">
              {order.pickupCode}
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-lg font-semibold text-green-900 mb-2">✓ Order Confirmed</p>
            <p className="text-sm text-green-800">
              Please wait for your code to be <strong>called out</strong> or <strong>displayed on the screen</strong>.
            </p>
            <p className="text-xs text-green-700 mt-2 font-medium">
              Come to the counter when you see or hear your code.
            </p>
          </div>
        </div>

        {/* Order Status */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Order Status</h2>
          <div
            className={`border-2 rounded-lg p-4 ${getStatusColor(order.status)}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-lg">{order.status}</span>
              {order.status === 'READY' && (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </div>
            <p className="text-sm mt-2">{getStatusMessage(order.status)}</p>
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Order Details</h2>
          <div className="space-y-3 mb-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between text-gray-700">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span className="font-semibold">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3">
            <div className="flex justify-between text-xl font-bold text-gray-900">
              <span>Total</span>
              <span className="text-primary-600">₹{order.totalAmount}</span>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <p>Order ID: {order._id}</p>
            <p>Order Time: {new Date(order.createdAt).toLocaleString()}</p>
            <p>Customer: {order.customerName}</p>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-blue-900 mb-2">How to Collect Your Order</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
            <li>Wait for your order to be prepared</li>
            <li>Watch the Ready Orders display screen near the counter</li>
            <li>When your pickup code appears, go to the counter</li>
            <li>Show your code and collect your food</li>
          </ol>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <button onClick={() => navigate('/')} className="btn-primary w-full">
            Order More
          </button>
          <button
            onClick={() => window.print()}
            className="btn-secondary w-full"
          >
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
