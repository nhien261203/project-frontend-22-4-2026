import { FaFacebook, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">🐾</span>
              </div>
              <span className="text-xl font-bold">PetShop</span>
            </div>
            <p className="text-gray-300 mb-4">
              Chuỗi cửa hàng thú cưng chuyên cung cấp thú cưng và phụ kiện chất lượng cao.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-blue-400 text-xl"><FaFacebook /></a>
              <a href="#" className="text-gray-300 hover:text-pink-400 text-xl"><FaInstagram /></a>
              <a href="#" className="text-gray-300 hover:text-red-400 text-xl"><FaYoutube /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white">Trang chủ</Link></li>
              <li><Link to="/pets" className="text-gray-300 hover:text-white">Thú cưng</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-white">Sản phẩm</Link></li>
              <li><Link to="/categories" className="text-gray-300 hover:text-white">Danh mục</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white">Tin tức</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Chăm sóc khách hàng</h4>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Liên hệ</Link></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Hướng dẫn mua hàng</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Chính sách giao hàng</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Chính sách đổi trả</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">FAQ</a></li>
            </ul>
          </div>

          {/* Store Locations */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hệ thống cửa hàng</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <FaMapMarkerAlt className="text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Cơ sở Cầu Giấy</p>
                  <p className="text-gray-300 text-sm">113 Tô Hiệu, Cầu Giấy, HN</p>
                  <p className="text-gray-300 text-sm">📞 0986 378 310</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <FaMapMarkerAlt className="text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Cơ sở Hà Đông</p>
                  <p className="text-gray-300 text-sm">61 Chiến Thắng, Hà Đông, HN</p>
                  <p className="text-gray-300 text-sm">📞 0949 111 520</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <span className="text-gray-300">© 2026 PetShop. Tất cả quyền được bảo lưu.</span>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <FaPhone className="text-green-400" />
                <span className="text-gray-300">Hotline: 0949 111 520</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaEnvelope className="text-blue-400" />
                <span className="text-gray-300">info@petshop.vn</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-orange-500 py-6">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-white text-lg font-semibold mb-2">Đăng ký nhận tin khuyến mãi</h3>
          <p className="text-white mb-4">Nhận thông tin sản phẩm mới và ưu đãi đặc biệt</p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Nhập email của bạn"
              className="flex-1 px-4 py-2 rounded-l-lg focus:outline-none"
            />
            <button className="bg-blue-600 text-white px-6 py-2 rounded-r-lg hover:bg-blue-700 transition duration-300">
              Đăng ký
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;