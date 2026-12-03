import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center auth-backdrop">
      <div className="flex flex-col items-center gap-4">
        <span className="material-symbols-outlined spinner-rotate text-white" style={{ fontSize: '36px' }}>progress_activity</span>
        <p className="font-body text-white text-sm font-semibold">Loading workspace...</p>
      </div>
    </div>
  );
}

export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export function RoleBasedRoute({ children, allowedRole }) {
  const { user, isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user.role !== allowedRole) {
    const redirectMap = { admin: '/admin/dashboard', manager: '/manager/dashboard', developer: '/developer/dashboard' };
    return <Navigate to={redirectMap[user.role] || '/login'} replace />;
  }
  return children;
}
