import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

export default function AgentPanel() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [hubs, setHubs] = useState([]);
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const fail = useCallback((err, fallback) => {
    if (err.response?.status === 401) {
      logout();
      navigate('/');
      return;
    }
    setMsg({ text: err.response?.data?.message || fallback, type: 'error' });
  }, [logout, navigate]);

  useEffect(() => {
    Promise.all([api.get('/hubs'), api.get('/parcels')])
      .then(([h, p]) => {
        setHubs(h.data.data);
        setParcels(p.data.data);
      })
      .catch((err) => fail(err, 'Could not load agent data'))
      .finally(() => setLoading(false));
  }, [fail]);

  const toggleHub = async (id) => {
    try {
      const res = await api.patch(`/hubs/${id}`);
      setHubs((prev) => prev.map((h) => (h._id === id ? res.data.data : h)));
      setMsg({ text: 'Hub updated (cache cleared)', type: 'success' });
    } catch (err) {
      fail(err, 'Toggle failed');
    }
  };

  const advance = async (parcel) => {
    const next = FLOW[FLOW.indexOf(parcel.status) + 1];
    try {
      const res = await api.patch(`/parcels/${parcel._id}/status`, { status: next });
      setParcels((prev) => prev.map((p) => (p._id === parcel._id ? { ...p, status: res.data.data.status } : p)));
      setMsg({ text: `${parcel.trackingId} → ${next}`, type: 'success' });
    } catch (err) {
      fail(err, 'Status update failed');
    }
  };

  if (loading) return <main className="page-shell"><p>Loading agent tools…</p></main>;

  return (
    <main className="page-shell">
      <h2>Agent Panel</h2>
      {msg.text && <p className={`form-message ${msg.type}`}>{msg.text}</p>}

      <h3>Hubs</h3>
      {hubs.map((h) => (
        <div className="hub-row" key={h._id}>
          <div className="row-info">
            <strong>{h.name}</strong>
            <span className="row-sub">{h.city} · {h.isOperational ? 'Operational' : 'Closed'}</span>
          </div>
          <button onClick={() => toggleHub(h._id)}>{h.isOperational ? 'Close hub' : 'Open hub'}</button>
        </div>
      ))}

      <h3>Parcels</h3>
      {parcels.length === 0 && <p>No parcels have been booked yet.</p>}
      {parcels.map((p) => {
        const idx = FLOW.indexOf(p.status);
        const canAdvance = idx !== -1 && idx < FLOW.length - 1;
        return (
          <div className="hub-row" key={p._id}>
            <div className="row-info">
              <strong>{p.trackingId}</strong>
              <span className="row-sub">{p.destinationCity} · {p.weightKg} kg · {p.status}</span>
            </div>
            {canAdvance && <button onClick={() => advance(p)}>Mark {FLOW[idx + 1]}</button>}
          </div>
        );
      })}
    </main>
  );
}
