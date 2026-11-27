import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useCurrency } from '../../hooks/useCurrency';

const BalanceChart = ({ transactions }) => {
  const { formatCurrency } = useCurrency();
  // Build running balance history from transactions (reversed = oldest first)
  const sorted = [...transactions].reverse();
  let running = 0;
  const data = sorted.map((tx) => {
    running += tx.type === 'credit' ? tx.amount : -tx.amount;
    const date = tx.date?.toDate?.() || new Date();
    return {
      name: date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
      balance: Math.max(0, running),
    };
  });

  if (data.length === 0) return null;

  return (
    <div style={{ width: '100%', height: 120 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="purpleStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6b6985' }} axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip
            cursor={{ stroke: 'rgba(167,139,250,0.35)', strokeDasharray: '3 3' }}
            contentStyle={{
              background: 'rgba(18,16,37,0.95)', border: '1px solid rgba(167,139,250,0.25)',
              borderRadius: 12, fontSize: 12, boxShadow: '0 12px 30px -10px rgba(0,0,0,0.6)',
            }}
            labelStyle={{ color: '#a1a1b5' }}
            itemStyle={{ color: '#c4b5fd' }}
            formatter={(v) => [formatCurrency(v), 'Balance']}
          />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="url(#purpleStroke)"
            strokeWidth={2.5}
            fill="url(#purpleGrad)"
            activeDot={{ r: 5, fill: '#c4b5fd', stroke: '#4f46e5', strokeWidth: 2 }}
            animationDuration={1200}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BalanceChart;
