import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MenuPage from './features/user/pages/MenuPage';
import CartPage from './features/user/pages/CartPage';
import CheckoutPage from './features/user/pages/CheckoutPage';
import OrderSuccessPage from './features/user/pages/OrderSuccessPage';
import AdminLoginPage from './features/admin/pages/AdminLoginPage';
import AdminDashboardPage from './features/admin/pages/AdminDashboardPage';
import ReadyOrdersDisplayPage from './features/admin/pages/ReadyOrdersDisplayPage';
import KitchenDashboardPage from './features/admin/pages/KitchenDashboardPage';

/**
 * Main App Component with routing
 */
function App() {
  return (
    <Router>
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<MenuPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/kitchen" element={<KitchenDashboardPage />} />
        
        {/* Public Display Screen */}
        <Route path="/ready" element={<ReadyOrdersDisplayPage />} />
      </Routes>
    </Router>
  );
}

export default App;
