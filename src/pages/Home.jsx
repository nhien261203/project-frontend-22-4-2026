import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPaw, FaShoppingCart, FaHeart, FaStar, FaTruck, FaShieldAlt, FaHeadset } from 'react-icons/fa';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import axios from 'axios';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([
    { id: 1, name: 'Thức ăn cho chó', price: 250000, image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=300&h=300&fit=crop', rating: 5 },
    { id: 2, name: 'Thức ăn cho mèo', price: 200000, image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=300&h=300&fit=crop', rating: 4 },
    { id: 3, name: 'Đồ chơi cho thú cưng', price: 150000, image: 'https://images.unsplash.com/photo-1601758003122-53c40e686a19?w=300&h=300&fit=crop', rating: 5 },
    { id: 4, name: 'Vòng cổ cho chó', price: 80000, image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=300&fit=crop', rating: 4 },
  ]);
  const [blogPosts, setBlogPosts] = useState([
    { id: 1, title: 'Cách chăm sóc thú cưng khỏe mạnh', image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&h=250&fit=crop', date: '2026-04-20' },
    { id: 2, title: 'Top 10 đồ chơi cho chó mèo', image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=250&fit=crop', date: '2026-04-18' },
    { id: 3, title: 'Dinh dưỡng cho thú cưng', image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400&h=250&fit=crop', date: '2026-04-15' },
  ]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingBlogs, setLoadingBlogs] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await axios.get('/api/products?limit=4');
        setFeaturedProducts(response.data.data.items || []);
        setLoadingProducts(false);
      } catch (error) {
        console.error('Error fetching featured products:', error);
        setLoadingProducts(false);
      }
    };

    const fetchBlogPosts = async () => {
      try {
        const response = await axios.get('/api/blog?limit=3');
        setBlogPosts(response.data.data.items || []);
        setLoadingBlogs(false);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        setLoadingBlogs(false);
      }
    };

    fetchFeaturedProducts();
    fetchBlogPosts();
  }, []);
  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=1200&h=600&fit=crop',
      title: 'Chào mừng đến với Pet Shop',
      subtitle: 'Khám phá thú cưng và sản phẩm chất lượng cho người bạn bốn chân',
      buttonText: 'Mua sắm ngay',
      buttonLink: '/products'
    },
    {
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1200&h=600&fit=crop',
      title: 'Thú cưng khỏe mạnh',
      subtitle: 'Tất cả thú cưng của chúng tôi đều được kiểm tra sức khỏe kỹ lưỡng',
      buttonText: 'Xem thú cưng',
      buttonLink: '/pets'
    },
    {
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=600&fit=crop',
      title: 'Sản phẩm chất lượng',
      subtitle: 'Phụ kiện và thức ăn từ các thương hiệu uy tín',
      buttonText: 'Khám phá sản phẩm',
      buttonLink: '/products'
    }
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
  };

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <section className="relative">
        <Slider {...sliderSettings}>
          {heroSlides.map((slide, index) => (
            <div key={index} className="relative h-96 md:h-[500px]">
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                  <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
                  <Link to={slide.buttonLink} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition duration-300">
                    {slide.buttonText}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <FaTruck className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Giao hàng nhanh</h3>
              <p className="text-gray-600">Đơn hàng từ 500k hỗ trợ ship tối đa 30k</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <FaShieldAlt className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Sản phẩm chính hãng</h3>
              <p className="text-gray-600">100% sản phẩm nhập khẩu chính hãng</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <FaHeadset className="text-4xl text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Hỗ trợ 24/7</h3>
              <p className="text-gray-600">Tư vấn chăm sóc thú cưng chuyên nghiệp</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Sản phẩm nổi bật</h2>
          {loadingProducts ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-48 bg-gray-200 animate-pulse"></div>
                  <div className="p-4">
                    <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 4).map(product => (
                <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 overflow-hidden">
                  <img src={product.image || 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=300&h=300&fit=crop'} alt={product.name} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`text-sm ${i < Math.round(product.rating || 4) ? 'text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <p className="text-2xl font-bold text-green-600 mb-3">{product.price?.toLocaleString()}₫</p>
                    <Link to={`/products/${product.id}`} className="block w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                      Xem chi tiết
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Link to="/products" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition duration-300">
              Xem tất cả sản phẩm
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Danh mục sản phẩm</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=300&fit=crop" alt="Cho" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">Dành cho chó</h3>
                <p className="text-gray-600 mb-4">Thức ăn, phụ kiện và chăm sóc cho chó cưng</p>
                <Link to="/categories" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                  Khám phá
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
              <img src="https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&h=300&fit=crop" alt="Meo" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">Dành cho mèo</h3>
                <p className="text-gray-600 mb-4">Thức ăn, phụ kiện và chăm sóc cho mèo yêu</p>
                <Link to="/categories" className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition duration-300">
                  Khám phá
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Tin tức & Kinh nghiệm</h2>
          {loadingBlogs ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-48 bg-gray-200 animate-pulse"></div>
                  <div className="p-4">
                    <div className="h-4 bg-gray-200 rounded animate-pulse mb-2 w-1/4"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.slice(0, 3).map(post => (
                <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
                  <img src={post.image || 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&h=250&fit=crop'} alt={post.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <p className="text-sm text-gray-500 mb-2">
                      {(post.date || post.createdAt)
                        ? new Date(post.date || post.createdAt).toLocaleDateString('vi-VN')
                        : 'Không có ngày'}
                    </p>
                    <h3 className="text-lg font-semibold mb-3 hover:text-blue-600 transition duration-300">
                      <Link to={`/blog/${post.id}`}>{post.title}</Link>
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {post.excerpt || post.description || 'Xem thêm thông tin thú vị về chăm sóc thú cưng.'}
                    </p>
                    <Link to={`/blog/${post.id}`} className="text-blue-600 hover:text-blue-800 font-medium">
                      Đọc thêm →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Sẵn sàng tìm thú cưng mơ ước?</h2>
          <p className="text-xl mb-8">Khám phá hàng ngàn sản phẩm chất lượng với giá tốt nhất</p>
          <div className="space-x-4">
            <Link to="/pets" className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300">
              Xem thú cưng
            </Link>
            <Link to="/products" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition duration-300">
              Mua sắm ngay
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;