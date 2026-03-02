import React from 'react'; 
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';  // npm i axios

function Home() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    axios.get('/api/cars').then(res => setCars(res.data));
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="">Car Rentals</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cars.map(car => (
          <div key={car.id} className="border p-4 rounded">
            <img src={car.image_url} alt={car.name} className="w-full h-48 object-cover" />
            <h2>{car.name}</h2>
            <Link to={`/car/${car.id}`} className="bg-blue-500 text-white px-4 py-2">View</Link>
          </div>
        ))}
      </div>
      <Link to="/dashboard" className="mt-4 inline-block bg-green-500 text-white px-4 py-2">Dashboard</Link>
    </div>
  );
}
export default Home;
