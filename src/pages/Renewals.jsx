import { useState } from 'react';
import { Search, RefreshCw, Phone, Mail } from 'lucide-react';
import { useData } from '../store/DataContext';
import { useTheme } from '../context/ThemeContext';

const today = new Date('2026-05-08');
function daysDiff(d) { return Math.round((new Date(d) - today) / 86400000); }
function urgency(days, theme) {
  if (days < 0) return { label: 'Overdue', color: theme.danger };
  if (days <= 30) return { label: 'Due Soon', color: theme.warning };
  if (days <= 90) return { label: 'Upcoming', color: '#3B82F6' };
  return { label: 'On Track', color: theme.success };
}

export default function RenewalsPage() {
  const { policies, customers, dispatch } = useData();
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const statusColor = { Active: theme.success, Lapsed: theme.warning, Expired: theme.danger };

  const rows = policies.filter(p => p.status !== 'Expired').map(p => {
    const customer = customers.find(c => c.id === p.customerId);
    const days = daysDiff(p.renewalDate || p.nextDueDate);
    const urg = urgency(days, theme);
    return { ...p, customer, days, urg };
  }).sort((a, b) => a.days - b.days);

  const filtered = rows.filter(p => {
    const ms = p.policyNo?.toLowerCase().includes(search.toLowerCase()) || p.plan?.toLowerCase().includes(search.toLowerCase()) || p.customer?.name?.toLowerCase().includes(search.toLowerCase());
    return ms && (filter === 'All' || p.urg.label === filter);
  });

  const markRenewed = (id) => dispatch({ type: 'UPDATE_POLICY', payload: { id, status: 'Active' } });

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'DM Serif Display, serif', color: theme.text }}>Renewals</h1>
          <p className="text-sm" style={{ color: theme.textMuted }}>Track upcoming and overdue policy renewals</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 lg:grid-cols-4">
        {['Overdue', 'Due Soon', 'Upcoming', 'On Track'].map(label => {
          const urg = urgency(label === 'Overdue' ? -1 : label === 'Due Soon' ? 15 : label === 'Upcoming' ? 60 : 120, theme);
          return (
            <div key={label} className="rounded-xl p-4 text-center cursor-pointer hover:shadow-sm transition"
              onClick={() => setFilter(filter === label ? 'All' : label)}
              style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, outline: filter === label ? `2px solid ${urg.color}` : 'none' }}>
              <p className="text-2xl font-bold" style={{ color: urg.color }}>{rows.filter(p => p.urg.label === label).length}</p>
              <p className="text-xs" style={{ color: theme.textMuted }}>{label}</p>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: theme.textMuted }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by policy, plan or customer..."
            className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none shadow-sm" style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, color: theme.text }} />
        </div>
        {['All', 'Overdue', 'Due Soon', 'Upcoming', 'On Track'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className="px-3 py-2 rounded-xl text-sm font-medium"
            style={{ background: filter === f ? theme.primary : theme.cardBg, color: filter === f ? 'white' : theme.textMuted, border: `1px solid ${theme.border}` }}>{f}</button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(p => (
          <div key={p.id} className="rounded-2xl p-5 hover:shadow-md transition-shadow" style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, borderLeft: `4px solid ${p.urg.color}` }}>
            <div className="flex items-start gap-4 flex-wrap">
              <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0" style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})` }}>
                {p.customer?.avatar?.[0] || '?'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div>
                    <p className="font-bold" style={{ color: theme.text }}>{p.customer?.name || 'Unknown'}</p>
                    <p className="text-xs font-mono mt-0.5" style={{ color: theme.textMuted }}>{p.policyNo}</p>
                    <p className="text-sm" style={{ color: theme.textMuted }}>{p.plan} · {p.provider}</p>
                  </div>
                  <span className="text-sm font-bold px-3 py-1 rounded-full" style={{ background: p.urg.color + '18', color: p.urg.color }}>
                    {p.days < 0 ? `${Math.abs(p.days)}d overdue` : p.days === 0 ? 'Due today' : `${p.days}d left`}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1 mt-3 text-xs sm:grid-cols-4">
                  <div><p style={{ color: theme.textMuted }}>Renewal Date</p><p className="font-semibold" style={{ color: theme.text }}>{p.renewalDate}</p></div>
                  <div><p style={{ color: theme.textMuted }}>Premium</p><p className="font-semibold" style={{ color: theme.text }}>₹{Number(p.premium).toLocaleString('en-IN')}</p></div>
                  <div><p style={{ color: theme.textMuted }}>Commission</p><p className="font-semibold" style={{ color: theme.accent }}>₹{Math.round(Number(p.premium) * Number(p.commissionPct) / 100).toLocaleString('en-IN')} ({p.commissionPct}%)</p></div>
                  <div><p style={{ color: theme.textMuted }}>Status</p><span className="font-semibold" style={{ color: statusColor[p.status] }}>{p.status}</span></div>
                </div>
                {p.customer && (
                  <div className="flex gap-2 mt-3">
                    <a href={`tel:${p.customer.phone}`} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg font-medium" style={{ background: theme.primary + '18', color: theme.primary }}><Phone size={12} /> Call</a>
                    <a href={`mailto:${p.customer.email}`} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg font-medium" style={{ background: theme.accent + '18', color: theme.accent }}><Mail size={12} /> Email</a>
                    <button onClick={() => markRenewed(p.id)} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg font-medium text-white" style={{ background: theme.success }}><RefreshCw size={12} /> Mark Renewed</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center py-16" style={{ color: theme.textMuted }}><RefreshCw size={48} className="mx-auto mb-3 opacity-30" /><p>No renewals found</p></div>}
      </div>
    </div>
  );
}
