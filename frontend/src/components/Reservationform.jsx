import React, { useState } from 'react';
import axios from 'axios';
import { backendUrl } from '../config'; // Make sure the path is correct
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Reservationform = () => {
  const [formData, setformData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '1',
  });

  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${backendUrl}/api/reservations/create`, formData);
      toast.success("Reservation created successfully");

      // Reset form
      setformData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '1',
      });
    } catch (error) {
      console.error('Error creating reservation:', error.response?.data || error.message || error);
      toast.error("Error creating reservation");
    }
    
  };

  const generateTimeSlots = () => {
    const timeSlot = [];
    for (let hour = 9; hour < 21; hour++) {
      const starthour = hour % 12 === 0 ? 12 : hour % 12;
      const startPeriod = hour < 12 ? 'AM' : 'PM';
      const endHour = (hour + 1) % 12 === 0 ? 12 : (hour + 1) % 12;
      const endPeriod = hour + 1 < 12 ? 'AM' : 'PM';
      timeSlot.push(`${starthour}:00 ${startPeriod} - ${endHour}:00 ${endPeriod}`);
    }
    return timeSlot;
  };

  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100'>
      <form onSubmit={handleSubmit} className='bg-white p-6 rounded-xl shadow-lg w-full max-w-md'>
        <h2 className='text-2xl font-semibold text-center text-gray-700 mb-6'>Booking Seat</h2>
        <input
          name='name'
          value={formData.name}
          onChange={handleChange}
          type='text'
          placeholder='Full Name'
          className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-emerald-300'
          required
        />
        <input
          name='email'
          value={formData.email}
          onChange={handleChange}
          type='email'
          placeholder='Email'
          className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-emerald-300'
          required
        />
        <input
          name='phone'
          value={formData.phone}
          onChange={handleChange}
          type='tel'
          placeholder='Phone number'
          className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-emerald-300'
          required
        />
        <input
          name='date'
          value={formData.date}
          onChange={handleChange}
          type='date'
          className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-emerald-300'
          required
        />

        <select
          name='time'
          value={formData.time}
          onChange={handleChange}
          className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-emerald-300'
          required
        >
          <option value=''>Select Time</option>
          {generateTimeSlots().map((slot, index) => (
            <option key={index} value={slot}>
              {slot}
            </option>
          ))}
        </select>

        <select
          name='guests'
          value={formData.guests}
          onChange={handleChange}
          className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-emerald-300'
          required
        >
          {[...Array(10).keys()].map((i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1} Guest(s)
            </option>
          ))}
        </select>

        <button
          type='submit'
          className='w-full bg-emerald-500 text-white p-3 rounded-lg hover:bg-emerald-600 transition'
        >
          Book Now
        </button>
      </form>
    </div>
  );
};

export default Reservationform;
