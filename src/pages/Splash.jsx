import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import CurrencySelector from '../components/ui/CurrencySelector';
import { useCurrency } from '../hooks/useCurrency';

const Splash = () => {
  const navigate = useNavigate();
  const { formatCurrency } = useCurrency();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-primary)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '60px 24px 48px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background glows */}
      <div style={{
        position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute', bottom: 100, right: -60,
        width: 200, height: 200,
        background: 'radial-gradient(circle, rgba(45,27,105,0.4) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />

      {/* Logo area */}
      <div style={{ textAlign: 'center', zIndex: 1 }}>
        <div style={{
          width: 80, height: 80,
          background: 'linear-gradient(135deg, #8b5cf6 0%, #5b21b6 55%, #312e81 100%)',
          borderRadius: 24,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
          boxShadow: '0 8px 32px rgba(124,58,237,0.4)',
          border: '1px solid rgba(124,58,237,0.4)',
        }}>
          <span style={{ fontSize: 32, fontWeight: 900, color: '#fff' }}>E</span>
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 900, color: 'var(--text-primary)', marginBottom: 8 }}>
          Europay
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
          Banking reimagined for Europe
        </p>
      </div>

      {/* Center illustration */}
      <div style={{ zIndex: 1, textAlign: 'center' }}>
        <div style={{
          background: 'linear-gradient(135deg, #160d33 0%, #3b1a8a 52%, #4f46e5 100%)',
          borderRadius: 24,
          padding: '28px 24px',
          border: '1px solid rgba(124,58,237,0.3)',
          boxShadow: '0 8px 40px rgba(124,58,237,0.2)',
          width: 280,
          margin: '0 auto',
        }}>
          <p style={{ fontSize: 11, color: 'rgba(167,139,250,0.7)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 16 }}>
            Virtual Card
          </p>
          <p style={{ fontSize: 28, fontWeight: 800, color: '#fff', marginBottom: 20 }}>{formatCurrency(0)}</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'rgba(241,241,249,0.5)' }}>John Doe</span>
            <span style={{ fontSize: 13, color: '#a78bfa', letterSpacing: 2 }}>•••• 4291</span>
          </div>
        </div>

        <div style={{ marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          {['Instant Transfers', 'Secure Wallet', 'Smart Insights'].map((f) => (
            <div key={f} style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: 20,
              padding: '8px 16px',
              fontSize: 12,
              color: 'var(--text-secondary)',
            }}>{f}</div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ width: '100%', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <CurrencySelector />
        <Button onClick={() => navigate('/register')} fullWidth>
          Create Account
        </Button>
        <Button onClick={() => navigate('/login')} variant="secondary" fullWidth>
          Sign In
        </Button>
      </div>
    </div>
  );
};

export default Splash;
