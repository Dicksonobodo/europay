import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ArrowLeftRight, ArrowDownCircle, User } from 'lucide-react';

const BottomNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const tabs = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: ArrowLeftRight, label: 'Transfer', path: '/transfer' },
    { icon: ArrowDownCircle, label: 'Withdraw', path: '/withdraw' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 430,
      background: 'linear-gradient(180deg, rgba(14,12,28,0.78) 0%, rgba(9,8,20,0.94) 100%)',
      backdropFilter: 'blur(22px) saturate(160%)',
      WebkitBackdropFilter: 'blur(22px) saturate(160%)',
      borderTop: '1px solid rgba(167,139,250,0.14)',
      boxShadow: '0 -12px 40px -12px rgba(0,0,0,0.6)',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      padding: '10px 0 20px 12px',
      zIndex: 100,
    }}>
      {/* soft glow line along the top edge */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: -1, left: '15%', right: '15%', height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.55), transparent)',
        pointerEvents: 'none',
      }} />
      {tabs.map(({ icon: Icon, label, path }) => {
        const active = pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className="ep-nav-item"
            aria-current={active ? 'page' : undefined}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px 18px',
              borderRadius: 12,
            }}
          >
            <div className="ep-nav-icon" style={{
              width: 40, height: 40,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: 13,
              background: active
                ? 'linear-gradient(135deg, rgba(139,92,246,0.32), rgba(79,70,229,0.22))'
                : 'transparent',
              boxShadow: active ? '0 6px 18px -6px rgba(124,58,237,0.7), inset 0 1px 0 rgba(255,255,255,0.08)' : 'none',
            }}>
              <Icon size={20} color={active ? '#c4b5fd' : '#6b6985'} style={{ transition: 'color 0.3s' }} />
            </div>
            <span style={{
              fontSize: 10,
              fontWeight: 700,
              color: active ? '#c4b5fd' : '#6b6985',
              letterSpacing: 0.4,
              transition: 'color 0.3s',
            }}>
              {label}
            </span>
            <span className="ep-nav-dot" aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
