import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// role prop is optional: used only for the agent route
export default function ProtectedRoute({ children, role }) {
  const { token, role: userRole } = useAuth();

  if (!token) return <Navigate to="/" replace />;            // not logged in
  if (role && userRole !== role) return <Navigate to="/my-parcels" replace />; // wrong role

  return children;
}