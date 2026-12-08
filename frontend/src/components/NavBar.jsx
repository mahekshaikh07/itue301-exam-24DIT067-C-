import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav style={{ display: 'flex', gap: 16, padding: 12, background: '#1e293b', alignItems: 'center' }}>
      <strong style={{ color: '#fff' }}>SwiftParcel</strong>
      {!token && <Link to="/" style={link}>Login</Link>}
      {token && <Link to="/book" style={link}>Book Parcel</Link>}
      {token && <Link to="/my-parcels" style={link}>My Parcels</Link>}
      {role === 'agent' && <Link to="/agent" style={link}>Agent Panel</Link>}
      {token && (
        <>
          <span style={{ color: '#cbd5e1', marginLeft: 'auto' }}>Hi, {customer?.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </nav>
  );
}

const link = { color: '#fff', textDecoration: 'none' };