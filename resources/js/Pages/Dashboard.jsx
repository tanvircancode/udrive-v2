import React from 'react';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useBooking } from '../context/BookingContext.jsx';

function Dashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get('/api/bookings').then(res => setBookings(res.data));
  }, [setBookings]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl mb-4">Bookings Dashboard</h1>
      <table className="w-full border-collapse border">
        <thead>
          <tr><th className="border p-2">Car</th><th>Name</th><th>NID</th><th>Address</th><th>Date</th><th>Booked At</th></tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking.id}>
              <td className="border p-2">{booking.car.name}</td>
              <td>{booking.name}</td>
              <td>{booking.nid}</td>
              <td>{booking.address}</td>
              <td>{booking.date}</td>
              <td>{new Date(booking.booked_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Dashboard;
