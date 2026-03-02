import React from 'react';

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import DatePicker from 'react-datepicker';  // npm i react-datepicker
import "react-datepicker/dist/react-datepicker.css";

function CarDetail() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [form, setForm] = useState({ name: '', nid: '', address: '', date: new Date() });
  const [activeDays, setActiveDays] = useState([]);

  useEffect(() => {
    axios.get(`/api/cars/${id}`).then(res => {
      setCar(res.data);
      setActiveDays(res.data.active_days);
    });
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post(`/api/cars/${id}/book`, form).then(() => alert('Booked!'));
  };

  const isValidDate = (date) => {
    const day = date.toLocaleDateString('en', { weekday: 'short' });
    return date >= new Date().setHours(0,0,0,0) / 1000 && activeDays.includes(day);
  };

  if (!car) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1>{car.name}</h1>
      <img src={car.image_url} alt={car.name} className="w-full h-64 object-cover mb-4" />
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="w-full p-2 border" />
        <input type="text" placeholder="NID (17 digits)" maxLength={17} value={form.nid} onChange={e => setForm({...form, nid: e.target.value})} required className="w-full p-2 border" />
        <textarea placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} required className="w-full p-2 border" />
        <DatePicker selected={form.date} onChange={d => setForm({...form, date: d})} filterDate={isValidDate} className="w-full p-2 border" />
        <button type="submit" className="bg-blue-500 text-white px-6 py-2">Book Now</button>
      </form>
    </div>
  );
}
export default CarDetail;
