import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaSearch } from 'react-icons/fa';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useCart } from '../contexts/CartContext';
import { toast } from 'react-toastify';

const Pets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [filteredPets, setFilteredPets] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await axios.get('/api/pets');
        console.log('Pets response:', response.data);
        setPets(response.data.data.items || []);
        setFilteredPets(response.data.data.items || []);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching pets:', err);
        setError('Failed to load pets');
        setLoading(false);
      }
    };
    fetchPets();
  }, []);

  useEffect(() => {
    const filtered = pets.filter(pet =>
      pet.name.toLowerCase().includes(search.toLowerCase()) ||
      pet.species?.toLowerCase().includes(search.toLowerCase()) ||
      pet.breed?.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredPets(filtered);
  }, [search, pets]);

  const renderSkeletonCards = () => (
    Array(8).fill(0).map((_, index) => (
      <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
        <Skeleton height={192} />
        <div className="p-4">
          <Skeleton height={24} width="80%" />
          <Skeleton height={16} width="60%" />
          <Skeleton height={16} width="50%" />
          <Skeleton height={16} width="40%" />
          <Skeleton height={32} width="100%" />
        </div>
      </div>
    ))
  );

  if (loading) return (
    <div className="container mx-auto p-4">
      <Skeleton height={40} width={200} className="mb-8 mx-auto" />
      <div className="mb-8 max-w-md mx-auto">
        <Skeleton height={40} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {renderSkeletonCards()}
      </div>
    </div>
  );
  if (error) return <div className="container mx-auto p-4 text-red-500 text-center">{error}</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8 text-center">Pets</h1>

      {/* Search Bar */}
      <div className="mb-8 max-w-md mx-auto">
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search pets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredPets.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No pets found.</p>
          </div>
        ) : (
          filteredPets.map(pet => (
            <div key={pet.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 overflow-hidden">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500">Pet Image</span>
              </div>
              <div className="p-4">
                <Link to={`/pets/${pet.id}`}>
                  <h2 className="text-lg font-semibold hover:text-blue-600 transition duration-200">{pet.name}</h2>
                </Link>
                <p className="text-gray-600 text-sm">Species: {pet.species}</p>
                <p className="text-gray-600 text-sm">Breed: {pet.breed}</p>
                <p className="text-gray-600 text-sm">Age: {pet.ageMonths} months</p>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-2xl font-bold text-green-600">${pet.price}</span>
                  <span className="text-sm text-gray-500">Stock: {pet.stock}</span>
                </div>
                {pet.vaccinated && (
                  <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mr-2">
                    Vaccinated
                  </span>
                )}
                {pet.Category && (
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                    {pet.Category.name}
                  </span>
                )}
                <Link to={`/pets/${pet.id}`} className="mt-3 inline-block w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                  View Details
                </Link>
                <button
                  onClick={() => {
                    addToCart(pet);
                    toast.success(`${pet.name} added to cart!`);
                  }}
                  className="mt-2 inline-block w-full bg-green-600 text-white text-center py-2 rounded-lg hover:bg-green-700 transition duration-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Pets;