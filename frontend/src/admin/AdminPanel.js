import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminPanel() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Function to fetch reservations
    const fetchReservations = async () => {
      try {
        console.log('Fetching reservations...');
        const response = await axios.get('/api/reservations/get');
        console.log('Reservation data received:', response.data);
        setReservations(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching reservations:', err);
        setError('Failed to load reservations. Please try again later.');
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/reservations/delete/${id}`);
      setReservations(reservations.filter(reservation => reservation._id !== id));
    } catch (err) {
      console.error('Error deleting reservation:', err);
      setError('Failed to delete reservation');
    }
  };

  if (loading) return <div>Loading reservations...</div>;
  if (error) return <div className="error">{error}</div>;
  
  return (
    <div className="admin-container">
      <h1>Reservation Management</h1>
      
      {reservations.length === 0 ? (
        <p>No reservations found.</p>
      ) : (
        <table className="reservation-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Guests</th>
              <th>Message</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((reservation) => (
              <tr key={reservation._id}>
                <td>{reservation.name}</td>
                <td>{reservation.email}</td>
                <td>{reservation.phone}</td>
                <td>{new Date(reservation.date).toLocaleDateString()}</td>
                <td>{reservation.time}</td>
                <td>{reservation.guests}</td>
                <td>{reservation.message}</td>
                <td>
                  <button 
                    onClick={() => handleDelete(reservation._id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminPanel;