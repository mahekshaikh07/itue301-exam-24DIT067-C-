import { useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import calculateCharge from '../utils/charge';

export default function BookParcelPage() {
  const { token } = useAuth();

  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Load hubs for the dropdown
  useEffect(() => {
    api.get('/hubs')
      .then((res) => setHubs(res.data.data))
      .catch(() => setHubs([]));
  }, []);

  // Derived value: calculated during render, NOT stored in state
  const w = Number(weightKg) || 0;
  const estimate = w > 0 ? calculateCharge(w, serviceType) : 0;

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const res = await api.post(
        '/parcels',
        { originHubId, destinationCity, weightKg: Number(weightKg), serviceType },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(`Parcel booked! Tracking ID: ${res.data.data.trackingId}`);
      setDestinationCity('');
      setWeightKg('');
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  }

  return (
    <div className="container">
      <h2>Book a Parcel</h2>
      <form onSubmit={handleSubmit}>
        <select value={originHubId} required onChange={(e) => setOriginHubId(e.target.value)}>
          <option value="">Select origin hub</option>
          {hubs.map((h) => (
            <option key={h._id} value={h._id} disabled={!h.isOperational}>
              {h.name} ({h.city}){!h.isOperational && ' - closed'}
            </option>
          ))}
        </select>

        <input placeholder="Destination city" value={destinationCity} onChange={(e) => setDestinationCity(e.target.value)} />
        <input type="number" step="0.1" placeholder="Weight (kg)" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} />

        <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </select>

        <p className="estimate"><strong>Estimated charge: ₹{estimate}</strong></p>
        <button type="submit">Book Parcel</button>
      </form>

      {message && <p className="form-message success">{message}</p>}
      {error && <p className="form-message error">{error}</p>}
    </div>
  );
}