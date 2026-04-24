import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { FaPlus, FaList, FaPaw, FaBox, FaTags } from 'react-icons/fa';

const AdminPanel = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('categories');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [pets, setPets] = useState([]);
  const [newCategory, setNewCategory] = useState({ name: '', type: 'pet' });
  const [newProduct, setNewProduct] = useState({ name: '', price: '', quantity: '', brand: '', categoryId: '' });
  const [newPet, setNewPet] = useState({ name: '', species: '', breed: '', ageMonths: '', price: '', stock: '', vaccinated: false, categoryId: '' });

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchCategories();
      fetchProducts();
      fetchPets();
    }
  }, [user]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/categories');
      setCategories(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products');
      setProducts(response.data.data.items);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchPets = async () => {
    try {
      const response = await axios.get('/api/pets');
      setPets(response.data.data.items);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/categories', newCategory);
      setNewCategory({ name: '', type: 'pet' });
      fetchCategories();
    } catch (error) {
      alert('Failed to create category');
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/products', newProduct);
      setNewProduct({ name: '', price: '', quantity: '', brand: '', categoryId: '' });
      fetchProducts();
    } catch (error) {
      alert('Failed to create product');
    }
  };

  const handleCreatePet = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/pets', newPet);
      setNewPet({ name: '', species: '', breed: '', ageMonths: '', price: '', stock: '', vaccinated: false, categoryId: '' });
      fetchPets();
    } catch (error) {
      alert('Failed to create pet');
    }
  };

  if (user?.role !== 'admin') {
    return <div className="container mx-auto p-4">Access denied. Admin only.</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8 text-center flex items-center justify-center gap-2">
        <FaTags className="text-blue-600" />
        Admin Panel
      </h1>
      <div className="mb-8 flex justify-center">
        <div className="bg-white rounded-lg shadow-md p-2 flex">
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-6 py-3 rounded-lg font-medium transition duration-300 flex items-center gap-2 ${
              activeTab === 'categories'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FaList />
            Categories
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 rounded-lg font-medium transition duration-300 flex items-center gap-2 ${
              activeTab === 'products'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FaBox />
            Products
          </button>
          <button
            onClick={() => setActiveTab('pets')}
            className={`px-6 py-3 rounded-lg font-medium transition duration-300 flex items-center gap-2 ${
              activeTab === 'pets'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FaPaw />
            Pets
          </button>
        </div>
      </div>

      {activeTab === 'categories' && (
        <div>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <FaList className="text-blue-600" />
            Manage Categories
          </h2>
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <FaPlus className="text-green-600" />
              Add New Category
            </h3>
            <form onSubmit={handleCreateCategory} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Category Name</label>
                  <input
                    type="text"
                    placeholder="Enter category name"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Type</label>
                  <select
                    value={newCategory.type}
                    onChange={(e) => setNewCategory({ ...newCategory, type: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="pet">Pet</option>
                    <option value="product">Product</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition duration-300 font-semibold flex items-center gap-2"
              >
                <FaPlus />
                Create Category
              </button>
            </form>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map(cat => (
              <div key={cat.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 p-6">
                <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-3xl">📁</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{cat.name}</h3>
                <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                  {cat.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <FaBox className="text-blue-600" />
            Manage Products
          </h2>
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <FaPlus className="text-green-600" />
              Add New Product
            </h3>
            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Product Name</label>
                  <input
                    type="text"
                    placeholder="Enter product name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Enter price"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Quantity</label>
                  <input
                    type="number"
                    placeholder="Enter quantity"
                    value={newProduct.quantity}
                    onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Brand</label>
                  <input
                    type="text"
                    placeholder="Enter brand"
                    value={newProduct.brand}
                    onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    value={newProduct.categoryId}
                    onChange={(e) => setNewProduct({ ...newProduct, categoryId: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Category</option>
                    {categories.filter(c => c.type === 'product').map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition duration-300 font-semibold flex items-center gap-2"
              >
                <FaPlus />
                Create Product
              </button>
            </form>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(prod => (
              <div key={prod.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 p-6">
                <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-gray-500">Product Image</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{prod.name}</h3>
                <p className="text-gray-600 mb-1">Price: <span className="font-bold text-green-600">${prod.price}</span></p>
                <p className="text-gray-600 mb-1">Quantity: {prod.quantity}</p>
                {prod.brand && <p className="text-gray-600 mb-2">Brand: {prod.brand}</p>}
                {prod.Category && (
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                    {prod.Category.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'pets' && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Manage Pets</h2>
          <form onSubmit={handleCreatePet} className="mb-6 bg-white p-4 rounded shadow">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                value={newPet.name}
                onChange={(e) => setNewPet({ ...newPet, name: e.target.value })}
                className="p-2 border rounded"
                required
              />
              <input
                type="text"
                placeholder="Species"
                value={newPet.species}
                onChange={(e) => setNewPet({ ...newPet, species: e.target.value })}
                className="p-2 border rounded"
                required
              />
              <input
                type="text"
                placeholder="Breed"
                value={newPet.breed}
                onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })}
                className="p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Age (months)"
                value={newPet.ageMonths}
                onChange={(e) => setNewPet({ ...newPet, ageMonths: e.target.value })}
                className="p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Price"
                value={newPet.price}
                onChange={(e) => setNewPet({ ...newPet, price: e.target.value })}
                className="p-2 border rounded"
                required
              />
              <input
                type="number"
                placeholder="Stock"
                value={newPet.stock}
                onChange={(e) => setNewPet({ ...newPet, stock: e.target.value })}
                className="p-2 border rounded"
                required
              />
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={newPet.vaccinated}
                  onChange={(e) => setNewPet({ ...newPet, vaccinated: e.target.checked })}
                  className="mr-2"
                />
                Vaccinated
              </label>
              <select
                value={newPet.categoryId}
                onChange={(e) => setNewPet({ ...newPet, categoryId: e.target.value })}
                className="p-2 border rounded"
              >
                <option value="">Select Category</option>
                {categories.filter(c => c.type === 'pet').map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="mt-4 bg-green-600 text-white px-4 py-2 rounded">Create Pet</button>
          </form>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pets.map(pet => (
              <div key={pet.id} className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold">{pet.name}</h3>
                <p>Species: {pet.species}</p>
                <p>Price: ${pet.price}</p>
                <p>Stock: {pet.stock}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;