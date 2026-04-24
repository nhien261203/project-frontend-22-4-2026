import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Blog = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        const response = await axios.get("/api/blog");
        setBlogPosts(response.data.data?.items || []);
      } catch (err) {
        console.error("Error fetching blog posts:", err);
        setError("Không thể tải bài viết");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  // 🔄 Loading skeleton
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="h-12 bg-gray-200 rounded animate-pulse mb-12 mx-auto w-1/3"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-200 animate-pulse"></div>
              <div className="p-6">
                <div className="h-4 bg-gray-200 rounded mb-2 w-1/4"></div>
                <div className="h-6 bg-gray-200 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ❌ Error
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-red-500 text-center">
        {error}
      </div>
    );
  }

  // ✅ Main UI
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12">
        Tin tức & Kinh nghiệm
      </h1>

      {/* Blog list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300"
          >
            <img
              src={
                post.image ||
                "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&h=300&fit=crop"
              }
              alt={post.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-6">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <span>
                  {post.createdAt
                    ? new Date(post.createdAt).toLocaleDateString("vi-VN")
                    : "N/A"}
                </span>
                <span className="mx-2">•</span>
                <span>{post.author || "Admin"}</span>
              </div>

              <h2 className="text-xl font-semibold mb-3 hover:text-blue-600 transition duration-300">
                <Link to={`/blog/${post.id}`}>{post.title}</Link>
              </h2>

              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.excerpt || "Không có mô tả"}
              </p>

              <Link
                to={`/blog/${post.id}`}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Đọc thêm →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter */}
      <div className="mt-16 bg-blue-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Đăng ký nhận tin tức mới
        </h2>
        <p className="text-gray-600 mb-6">
          Nhận những bài viết hữu ích về chăm sóc thú cưng
        </p>

        <div className="max-w-md mx-auto flex">
          <input
            type="email"
            placeholder="Nhập email của bạn"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-blue-600 text-white px-6 py-2 rounded-r-lg hover:bg-blue-700 transition duration-300">
            Đăng ký
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;