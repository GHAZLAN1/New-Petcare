import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Protects pages that require a login. The role prop is optional.
export default function ProtectedRoute({ children, role }) {
  const { token, user } = useSelector((state) => state.auth);

  if (!token) return <Navigate to="/login" replace />;
  if (role && user?.role !== role) {
    return <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }

  return children;
}
