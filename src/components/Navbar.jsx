import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { FaSearch, FaShoppingCart, FaUser, FaBars } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-blue-600 text-white text-sm py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>📞 Hotline: 0949 111 520</span>
            <span>🚚 Giao hàng toàn quốc</span>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span>Xin chào, {user.fullName}</span>
                <button onClick={logout} className="hover:underline">Đăng xuất</button>
              </>
            ) : (
              <>
                <Link to="/register" className="hover:underline">Đăng ký</Link>
                <Link to="/login" className="hover:underline">Đăng nhập</Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">🐾</span>
            </div>
            <span className="text-2xl font-bold text-blue-600">PetShop</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="absolute right-3 top-2.5 text-gray-400 hover:text-blue-600">
                <FaSearch />
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-6">
            {/* Cart */}
            <Link to="/cart" className="flex items-center space-x-2 hover:text-blue-600 transition duration-300">
              <div className="relative">
                <FaShoppingCart className="text-2xl" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </div>
              <span className="hidden md:block">Giỏ hàng</span>
            </Link>

            {/* Profile */}
            {user && (
              <Link to="/profile" className="flex items-center space-x-2 hover:text-blue-600 transition duration-300">
                <FaUser className="text-xl" />
                <span className="hidden md:block">Tài khoản</span>
              </Link>
            )}

            {/* Admin */}
            {user?.role === 'admin' && (
              <Link to="/admin" className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition duration-300">
                Admin
              </Link>
            )}

            {/* Mobile Menu */}
            <button className="md:hidden">
              <FaBars className="text-xl" />
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex justify-center mt-4 space-x-8">
          <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition duration-300">Trang chủ</Link>
          <Link to="/categories" className="text-gray-700 hover:text-blue-600 font-medium transition duration-300">Danh mục</Link>
          <Link to="/pets" className="text-gray-700 hover:text-blue-600 font-medium transition duration-300">Thú cưng</Link>
          <Link to="/products" className="text-gray-700 hover:text-blue-600 font-medium transition duration-300">Sản phẩm</Link>
          <Link to="/blog" className="text-gray-700 hover:text-blue-600 font-medium transition duration-300">Tin tức</Link>
          <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition duration-300">Liên hệ</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;