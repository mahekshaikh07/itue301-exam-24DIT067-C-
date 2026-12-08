import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import ParcelCard from '../components/ParcelCard';

const FILTERS = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];

export default function MyParcelsPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const loadParcels = async () => {
      try {
        const res = await api.get('/parcels/my');
        setParcels(res.data.data);
      } catch (err) {
        if (err.response?.status === 401) {
          logout();
          navigate('/');
          return;
        }
        setError('Unable to load your parcels. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    loadParcels();
  }, [logout, navigate]);

  // onCancel receives trackingId (ParcelCard contract); look up the parcel's _id for the API
  const handleCancel = async (trackingId) => {
    const target = parcels.find((p) => p.trackingId === trackingId);
    if (!target || !window.confirm('Cancel this parcel?')) return;
    try {
      const res = await api.patch(`/parcels/${target._id}/cancel`);
      // update only that parcel from the response, no re-fetch
      setParcels((prev) => prev.map((p) => (p._id === target._id ? { ...p, ...res.data.data } : p)));
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/');
        return;
      }
      alert(err.response?.data?.message || 'Cancel failed');
    }
  };

  // Derived at render time; full array stays in state
  const visible = filter === 'All' ? parcels : parcels.filter((p) => p.status === filter);

  if (loading) return <main className="page-shell"><p>Loading your parcels...</p></main>;
  if (error) return <main className="page-shell"><p className="inline-error">{error}</p></main>;

  return (
    <main className="page-shell">
      <div className="page-head">
        <h2>My Parcels</h2>
        <select className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
          {FILTERS.map((f) => <option key={f} value={f}>{f === 'All' ? 'All statuses' : f}</option>)}
        </select>
      </div>

      {visible.length === 0 ? (
        <p>{parcels.length === 0 ? 'No parcels booked yet.' : 'No parcels match this filter.'}</p>
      ) : (
        visible.map((p) => (
          <ParcelCard
            key={p._id}
            trackingId={p.trackingId}
            destinationCity={p.destinationCity}
            weightKg={p.weightKg}
            serviceType={p.serviceType}
            status={p.status}
            charge={p.charge}
            onCancel={handleCancel}
          />
        ))
      )}
    </main>
  );
}
