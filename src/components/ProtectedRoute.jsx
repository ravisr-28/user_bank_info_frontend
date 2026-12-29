import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LoadingCards } from './StateFeedback';

export function ProtectedRoute({ children, requireAdmin = false }) {
  const { isAuthenticated, isAdmin, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div style={{ maxWidth: 520, margin: '40px auto', padding: '0 16px' }}>
        <LoadingCards count={2} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/payments" replace />;
  }

  return children;
}
