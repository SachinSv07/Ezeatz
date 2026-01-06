import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import menuService from '../../../shared/services/menuService';
import Loading from '../../../shared/components/Loading';
import ErrorMessage from '../../../shared/components/ErrorMessage';

/**
 * Menu page - displays all available food items
 */
const MenuPage = () => {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'Breakfast', 'Lunch', 'Snacks', 'Beverages', 'Dinner'];

  useEffect(() => {
    fetchMenuItems();
    loadCartFromStorage();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const data = await menuService.getMenuItems();
      setMenuItems(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadCartFromStorage = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  };

  const saveCartToStorage = (updatedCart) => {
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const addToCart = (item) => {
    const existingItem = cart.find((cartItem) => cartItem._id === item._id);
    let updatedCart;

    if (existingItem) {
      updatedCart = cart.map((cartItem) =>
        cartItem._id === item._id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    } else {
      updatedCart = [...cart, { ...item, quantity: 1 }];
    }

    setCart(updatedCart);
    saveCartToStorage(updatedCart);
  };

  const removeFromCart = (itemId) => {
    const existingItem = cart.find((cartItem) => cartItem._id === itemId);
    let updatedCart;

    if (existingItem.quantity > 1) {
      updatedCart = cart.map((cartItem) =>
        cartItem._id === itemId
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      );
    } else {
      updatedCart = cart.filter((cartItem) => cartItem._id !== itemId);
    }

    setCart(updatedCart);
    saveCartToStorage(updatedCart);
  };

  const getItemQuantity = (itemId) => {
    const item = cart.find((cartItem) => cartItem._id === itemId);
    return item ? item.quantity : 0;
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const filteredItems =
    selectedCategory === 'ALL'
      ? (Array.isArray(menuItems) ? menuItems : [])
      : (Array.isArray(menuItems) ? menuItems.filter((item) => item.category === selectedCategory) : []);

  if (loading) return <Loading message="Loading menu..." />;
  if (error) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <ErrorMessage message={error} onRetry={fetchMenuItems} />
        <p className="text-sm text-gray-600 mt-4">Make sure the backend is running and VITE_API_BASE_URL is set correctly.</p>
        <p className="text-xs text-gray-500 mt-2">API Base URL: {import.meta.env.VITE_API_BASE_URL || '/api'}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary-600">EZeatz</h1>
              <p className="text-sm text-gray-600">College Cafeteria</p>
            </div>
            <button
              onClick={() => navigate('/cart')}
              className="relative bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              View Cart
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="bg-white border-b sticky top-[73px] z-10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No items available in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const quantity = getItemQuantity(item._id);
              return (
                <div key={item._id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    </div>
                    <span className="ml-3 px-2 py-1 bg-primary-100 text-primary-700 text-xs font-semibold rounded">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-primary-600">
                      ₹{item.price}
                    </span>

                    {quantity === 0 ? (
                      <button
                        onClick={() => addToCart(item)}
                        className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                      >
                        Add
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="bg-gray-200 text-gray-700 w-8 h-8 rounded-full font-bold hover:bg-gray-300 transition-colors"
                        >
                          -
                        </button>
                        <span className="text-lg font-bold w-8 text-center">{quantity}</span>
                        <button
                          onClick={() => addToCart(item)}
                          className="bg-primary-600 text-white w-8 h-8 rounded-full font-bold hover:bg-primary-700 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Fixed bottom cart button for mobile */}
      {getTotalItems() > 0 && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-4">
          <button
            onClick={() => navigate('/cart')}
            className="w-full bg-primary-600 text-white px-6 py-4 rounded-lg font-bold text-lg hover:bg-primary-700 transition-colors"
          >
            View Cart ({getTotalItems()} items)
          </button>
        </div>
      )}
    </div>
  );
};

export default MenuPage;
