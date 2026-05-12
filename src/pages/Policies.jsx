import { useState } from 'react';
import { Search, Plus, Shield } from 'lucide-react';
import { useData } from '../store/DataContext';
import { useTheme } from '../context/ThemeContext';
import PolicyModal from '../components/modals/PolicyModal';
import { LIFE_TYPES } from '../data/mockData';

const typeColors = { 'Life Insurance': '#0B1F3A', 'Health Insurance': '#2E7D5E', 'Term Insurance': '#3B82F6', 'Endowment': '#8B5CF6', 'ULIP': '#C8993A', 'Motor Insurance': '#6B7280', 'Child Plan': '#EC4899' };

export default function PoliciesPage() {
  const { policies, customers } = useData();
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(null);
  const statusColor = { Active: theme.success, Lapsed: theme.warning, Expired: theme.danger };

  const filtered = policies.filter(p => {
    const c = customers.find(cu => cu.id === p.customerId);
    const ms = p.policyNo?.toLowerCase().includes(search.toLowerCase()) || p.plan?.toLowerCase().includes(search.toLowerCase()) || p.provider?.toLowerCase().includes(search.toLowerCase()) || (c && c.name.toLowerCase().includes(search.toLowerCase()));
    return ms && (filter === 'All' || p.status === filter);
  });

  return (
    <div>
      {modal && <PolicyModal policy={modal === 'add' ? null : modal} onClose={() => setModal(null)} />}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'DM Serif Display, serif', color: theme.text }}>Policies</h1>
          <p className="text-sm" style={{ color: theme.textMuted }}>{policies.length} total</p>
        </div>
        <button onClick={() => setModal('add')} className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium" style={{ background: theme.accent }}><Plus size={16} /> New Policy</button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {['Active', 'Lapsed', 'Expired'].map(s => (
          <div key={s} className="rounded-xl p-4 text-center cursor-pointer hover:shadow-sm transition" onClick={() => setFilter(filter === s ? 'All' : s)}
            style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, outline: filter === s ? `2px solid ${statusColor[s]}` : 'none' }}>
            <p className="text-2xl font-bold" style={{ color: statusColor[s] }}>{policies.filter(p => p.status === s).length}</p>
            <p className="text-xs" style={{ color: theme.textMuted }}>{s}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: theme.textMuted }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search policy, plan, provider or customer..."
            className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none shadow-sm" style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, color: theme.text }} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', 'Active', 'Lapsed', 'Expired'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className="px-3 py-2 rounded-xl text-sm font-medium transition"
              style={{ background: filter === f ? theme.primary : theme.cardBg, color: filter === f ? 'white' : theme.textMuted, border: `1px solid ${theme.border}` }}>{f}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filtered.map(p => {
          const c = customers.find(cu => cu.id === p.customerId);
          const sc = statusColor[p.status] || theme.textMuted;
          const tc = typeColors[p.type] || theme.textMuted;
          const commAmt = Math.round(Number(p.premium) * Number(p.commissionPct) / 100);
          return (
            <div key={p.id} className="rounded-2xl overflow-hidden hover:shadow-md transition-shadow" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
              <div className="h-1.5" style={{ background: tc }} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-mono" style={{ color: theme.textMuted }}>{p.policyNo}</p>
                    <p className="font-bold mt-0.5" style={{ color: theme.text }}>{p.plan}</p>
                    <p className="text-xs" style={{ color: theme.textMuted }}>{p.provider}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: sc + '18', color: sc }}>{p.status}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: tc + '18', color: tc }}>{p.type}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: LIFE_TYPES.includes(p.type) ? theme.primary + '18' : theme.success + '18', color: LIFE_TYPES.includes(p.type) ? theme.primary : theme.success }}>
                      {LIFE_TYPES.includes(p.type) ? '🛡 Life' : '☂ General'}
                    </span>
                    <button onClick={() => setModal(p)} className="text-xs px-2 py-0.5 rounded-full mt-1" style={{ background: theme.accent + '18', color: theme.accent }}>Edit</button>
                  </div>
                </div>
                {c && <div className="flex items-center gap-2 mb-3 px-3 py-2 rounded-lg" style={{ background: theme.bg }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: theme.primary }}>{c.avatar[0]}</div>
                  <span className="text-sm font-medium" style={{ color: theme.text }}>{c.name}</span>
                </div>}
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                  <div><p style={{ color: theme.textMuted }}>Sum Assured</p><p className="font-semibold text-sm" style={{ color: theme.text }}>₹{(Number(p.sumAssured) / 100000).toFixed(1)}L</p></div>
                  <div><p style={{ color: theme.textMuted }}>Premium/{p.premiumFrequency}</p><p className="font-semibold text-sm" style={{ color: theme.text }}>₹{Number(p.premium).toLocaleString('en-IN')}</p></div>
                  <div><p style={{ color: theme.textMuted }}>Nominee</p><p className="truncate" style={{ color: theme.textMuted }}>{p.nominees}</p></div>
                  <div><p style={{ color: theme.textMuted }}>Next Due</p><p style={{ color: theme.accent }}>{p.nextDueDate}</p></div>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl px-4 py-3" style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})` }}>
                  <div><p className="text-xs opacity-60 text-white">Commission</p><p className="text-lg font-bold" style={{ color: theme.accentLight }}>₹{commAmt.toLocaleString('en-IN')}</p></div>
                  <div className="text-right"><p className="text-xs opacity-60 text-white">Rate</p><p className="text-2xl font-bold text-white">{p.commissionPct}%</p></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && <div className="text-center py-16" style={{ color: theme.textMuted }}><Shield size={48} className="mx-auto mb-3 opacity-30" /><p>No policies found</p></div>}
    </div>
  );
}
