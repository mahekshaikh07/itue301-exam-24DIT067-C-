import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand"><span className="brand-mark">S</span>SwiftParcel</Link>
      <div className="nav-links">
        {!token && <Link to="/login" className={`nav-link${pathname === '/' || pathname === '/login' ? ' active' : ''}`}>Login</Link>}
        {token && <Link to="/book" className={`nav-link${pathname === '/book' ? ' active' : ''}`}>Book Parcel</Link>}
        {token && <Link to="/my-parcels" className={`nav-link${pathname === '/my-parcels' ? ' active' : ''}`}>My Parcels</Link>}
        {(role === 'agent' || role === 'admin') && <Link to="/agent" className={`nav-link${pathname === '/agent' ? ' active' : ''}`}>Operations Panel</Link>}
      </div>
      {token && (
        <div className="nav-user">
          <span>Hi, {customer?.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}