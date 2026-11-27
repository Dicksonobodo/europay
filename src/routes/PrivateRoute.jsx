import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const PrivateRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();

  // Don't do anything until Firebase confirms auth state
  if (loading) return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: '100vh', background: 'var(--bg-primary)',
      flexDirection: 'column', gap: 16,
    }}>
      <div style={{
        width: 48, height: 48,
        borderRadius: '50%',
        background: 'conic-gradient(from 0deg, transparent 0deg, #4f46e5 120deg, #a78bfa 300deg, transparent 360deg)',
        WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))',
        mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))',
        filter: 'drop-shadow(0 0 10px rgba(139,92,246,0.55))',
        animation: 'spin 0.9s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Loading…</p>
    </div>
  );

  return currentUser ? children : <Navigate to="/" replace />;
};

export default PrivateRoute;