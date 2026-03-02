import React from 'react';

import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CarDetail from './pages/CarDetail';
import Dashboard from './pages/Dashboard';
import { BookingProvider } from './context/BookingContext';  // Optional context

function App() {
  return (
    <BookingProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/car/:id" element={<CarDetail />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BookingProvider>
  );
}
export default App;
