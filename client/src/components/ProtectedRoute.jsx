import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Redirects to /login when there is no logged-in user
export default function ProtectedRoute({ children }) {
  const token = useSelector((s) => s.auth.token);
  return token ? children : <Navigate to="/login" replace />;
}
