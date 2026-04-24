import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';

const PetDetail = () => {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await axios.get(`/api/pets/${id}`);
        setPet(response.data.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load pet');
        setLoading(false);
      }
    };
    fetchPet();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(pet);
    alert('Added to cart!');
  };

  if (loading) return <div className="container mx-auto p-4">Loading...</div>;
  if (error) return <div className="container mx-auto p-4 text-red-500">{error}</div>;
  if (!pet) return <div className="container mx-auto p-4">Pet not found</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-3xl font-bold mb-4">{pet.name}</h1>
        <p className="text-gray-600 mb-2">Species: {pet.species}</p>
        <p className="text-gray-600 mb-2">Breed: {pet.breed}</p>
        <p className="text-gray-600 mb-2">Age: {pet.ageMonths} months</p>
        <p className="text-2xl font-semibold text-green-600 mb-2">Price: ${pet.price}</p>
        <p className="mb-2">Stock: {pet.stock}</p>
        <p className="mb-2">Vaccinated: {pet.vaccinated ? 'Yes' : 'No'}</p>
        <p className="mb-4">Description: {pet.description}</p>
        {pet.Category && <p>Category: {pet.Category.name}</p>}
        <button onClick={handleAddToCart} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Add to Cart</button>
      </div>
    </div>
  );
};

export default PetDetail;