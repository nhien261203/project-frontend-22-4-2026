import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
  const stores = [
    {
      name: 'Cơ sở Cầu Giấy',
      address: '113 Tô Hiệu, Phường Nghĩa Tân, Quận Cầu Giấy, Hà Nội',
      phone: '0986 378 310',
      hours: '8:00 - 21:00 hàng ngày'
    },
    {
      name: 'Cơ sở Hà Đông',
      address: '61 Chiến Thắng, Văn Quán, Hà Đông, Hà Nội',
      phone: '0949 111 520',
      hours: '8:00 - 21:00 hàng ngày'
    },
    {
      name: 'Cơ sở Nam Từ Liêm',
      address: '277 Lương Thế Vinh, Trung Văn, Nam Từ Liêm, Hà Nội',
      phone: '0982 242 432',
      hours: '8:00 - 21:00 hàng ngày'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12">Liên hệ với chúng tôi</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6">Gửi tin nhắn</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Họ tên *</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại</label>
              <input
                type="tel"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Chủ đề</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Tư vấn mua hàng</option>
                <option>Hỗ trợ kỹ thuật</option>
                <option>Khiếu nại</option>
                <option>Khác</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nội dung *</label>
              <textarea
                rows="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Gửi tin nhắn
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="space-y-8">
          {/* Contact Details */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Thông tin liên hệ</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <FaPhone className="text-blue-600 text-xl" />
                <div>
                  <p className="font-medium">Hotline</p>
                  <p className="text-gray-600">0949 111 520</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-blue-600 text-xl" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-600">info@petshop.vn</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FaClock className="text-blue-600 text-xl" />
                <div>
                  <p className="font-medium">Giờ làm việc</p>
                  <p className="text-gray-600">8:00 - 21:00 hàng ngày</p>
                </div>
              </div>
            </div>
          </div>

          {/* Store Locations */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Hệ thống cửa hàng</h2>
            <div className="space-y-6">
              {stores.map((store, index) => (
                <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                  <h3 className="font-semibold text-lg mb-2">{store.name}</h3>
                  <div className="space-y-1 text-gray-600">
                    <div className="flex items-start space-x-2">
                      <FaMapMarkerAlt className="text-red-500 mt-1 flex-shrink-0" />
                      <span className="text-sm">{store.address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaPhone className="text-green-500" />
                      <span className="text-sm">{store.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaClock className="text-purple-500" />
                      <span className="text-sm">{store.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="mt-12 bg-gray-200 rounded-lg h-96 flex items-center justify-center">
        <p className="text-gray-500">Bản đồ hệ thống cửa hàng sẽ được hiển thị tại đây</p>
      </div>
    </div>
  );
};

export default Contact;