import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// role prop is optional: used only for the agent route
export default function ProtectedRoute({ children, role }) {
  const { token, role: userRole } = useAuth();

  if (!token) return <Navigate to="/" replace />;
  const allowedRoles = Array.isArray(role) ? role : [role];
  if (role && !allowedRoles.includes(userRole)) return <Navigate to="/my-parcels" replace />;

  return children;
}