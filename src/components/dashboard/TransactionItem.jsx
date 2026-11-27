import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { getCategoryInfo } from '../../utils/categories';
import { useCurrency } from '../../hooks/useCurrency';

const TransactionItem = ({ tx, onClick }) => {
  const { formatCurrency } = useCurrency();
  const isCredit = tx.type === 'credit';

  const date = tx.date?.toDate?.() || new Date();
  const dateStr = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const timeStr = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const cat = getCategoryInfo(tx.description);
  const CatIcon = cat.icon;

  return (
    <div
      onClick={onClick}
      className="ep-tx-row"
      data-clickable={onClick ? 'true' : undefined}
      style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '14px 0',
        borderBottom: '1px solid var(--border)',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <div style={{
        width: 42, height: 42, borderRadius: 13, flexShrink: 0,
        background: isCredit
          ? 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.06))'
          : 'linear-gradient(135deg, rgba(239,68,68,0.2), rgba(239,68,68,0.06))',
        border: isCredit ? '1px solid rgba(16,185,129,0.22)' : '1px solid rgba(239,68,68,0.22)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {isCredit
          ? <ArrowDownLeft size={18} color="#34d399" />
          : <ArrowUpRight size={18} color="#f87171" />
        }
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>
          {tx.description}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{dateStr} · {timeStr}</p>
          <span style={{
            fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 6,
            background: cat.bg, color: cat.color, border: `1px solid ${cat.border}`,
            display: 'inline-flex', alignItems: 'center', gap: 4,
          }}>
            <CatIcon size={10} />
            {cat.label}
          </span>
        </div>
      </div>
      <p style={{
        fontSize: 15, fontWeight: 700,
        color: isCredit ? '#34d399' : '#f87171',
      }}>
        {isCredit ? '+' : '-'}{formatCurrency(tx.amount)}
      </p>
    </div>
  );
};

export default TransactionItem;
