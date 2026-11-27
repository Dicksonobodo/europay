import AnimatedBalance from './AnimatedBalance';
import { useCurrency } from '../../hooks/useCurrency';

const BankCard = ({ balance, cardNumber, fullName, isFrozen }) => {
  const { currency } = useCurrency();
  return (
    <div className="ep-bank-card" style={{
      background: isFrozen
        ? 'linear-gradient(135deg, #0c1424 0%, #13233f 55%, #1b3260 100%)'
        : 'linear-gradient(135deg, #160d33 0%, #3b1a8a 52%, #4f46e5 100%)',
      borderRadius: 24, padding: '28px 24px',
      position: 'relative', overflow: 'hidden',
      border: isFrozen ? '1px solid rgba(96,165,250,0.35)' : '1px solid rgba(196,181,253,0.28)',
      boxShadow: isFrozen
        ? '0 18px 50px -18px rgba(59,130,246,0.55), inset 0 1px 0 rgba(255,255,255,0.08)'
        : '0 18px 50px -18px rgba(124,58,237,0.75), inset 0 1px 0 rgba(255,255,255,0.12)',
      minHeight: 180,
    }}>
      <div className="ep-bank-card__orb" style={{
        position: 'absolute', top: -50, right: -40, width: 170, height: 170,
        background: isFrozen ? 'rgba(96,165,250,0.25)' : 'rgba(192,132,252,0.38)',
        borderRadius: '50%', filter: 'blur(44px)',
      }} />
      <div className="ep-bank-card__orb ep-bank-card__orb--b" style={{
        position: 'absolute', bottom: -30, left: 10, width: 130, height: 130,
        background: isFrozen ? 'rgba(59,130,246,0.18)' : 'rgba(99,102,241,0.35)',
        borderRadius: '50%', filter: 'blur(40px)',
      }} />
      {/* subtle grid texture */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.25,
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
        maskImage: 'linear-gradient(135deg, transparent 30%, #000 100%)',
        WebkitMaskImage: 'linear-gradient(135deg, transparent 30%, #000 100%)',
      }} />
      {!isFrozen && <div className="ep-bank-card__sheen" aria-hidden="true" />}

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <p style={{ fontSize: 10, color: isFrozen ? 'rgba(147,197,253,0.8)' : 'rgba(221,214,254,0.85)', fontWeight: 700, letterSpacing: 1.8, textTransform: 'uppercase', marginBottom: 4 }}>Europay</p>
          <p style={{ fontSize: 12, color: 'rgba(244,243,251,0.65)' }}>Virtual Card</p>
        </div>
        <div style={{
          background: isFrozen ? 'rgba(59,130,246,0.22)' : 'rgba(255,255,255,0.1)',
          borderRadius: 10, padding: '6px 12px',
          border: isFrozen ? '1px solid rgba(96,165,250,0.4)' : '1px solid rgba(255,255,255,0.18)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}>
          {isFrozen
            ? <span style={{ fontSize: 11, color: '#93c5fd', fontWeight: 700 }}>🔒 FROZEN</span>
            : <span style={{ fontSize: 11, color: '#ede9fe', fontWeight: 700 }}>{currency} display</span>
          }
        </div>
      </div>

      <div style={{ position: 'relative', marginBottom: 24 }}>
        <p style={{ fontSize: 11, color: 'rgba(244,243,251,0.6)', marginBottom: 4, letterSpacing: 0.5 }}>Available Balance</p>
        <p style={{ fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: -0.8, textShadow: '0 2px 18px rgba(0,0,0,0.25)' }}>
          <AnimatedBalance value={balance || 0} />
        </p>
      </div>

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <p style={{ fontSize: 10, color: 'rgba(244,243,251,0.5)', marginBottom: 2 }}>Cardholder</p>
          <p style={{ fontSize: 13, color: '#f4f3fb', fontWeight: 600 }}>{fullName || '—'}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 10, color: 'rgba(244,243,251,0.5)', marginBottom: 2 }}>Card No.</p>
          <p style={{ fontSize: 14, color: isFrozen ? '#93c5fd' : '#ddd6fe', fontWeight: 700, letterSpacing: 2 }}>
            •••• {cardNumber || '0000'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BankCard;
