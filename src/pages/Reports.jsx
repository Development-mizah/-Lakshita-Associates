import { useState } from 'react';
import { TrendingUp, Shield, IndianRupee, Download, Heart, Umbrella } from 'lucide-react';
import { useData } from '../store/DataContext';
import { useTheme } from '../context/ThemeContext';
import { LIFE_TYPES, GENERAL_TYPES } from '../data/mockData';

export default function ReportsPage() {
  const { policies, customers, leads } = useData();
  const { theme } = useTheme();
  const [tab, setTab] = useState('premium');

  const activePolicies = policies.filter(p => p.status === 'Active');
  const lifePolicies = activePolicies.filter(p => LIFE_TYPES.includes(p.type));
  const generalPolicies = activePolicies.filter(p => GENERAL_TYPES.includes(p.type));
  const totalYearly = activePolicies.reduce((s, p) => s + Number(p.premium), 0);
  const totalMonthly = Math.round(totalYearly / 12);
  const totalCommission = Math.round(activePolicies.reduce((s, p) => s + (Number(p.premium) * Number(p.commissionPct) / 100), 0));
  const lifeTotal = lifePolicies.reduce((s, p) => s + Number(p.premium), 0);
  const generalTotal = generalPolicies.reduce((s, p) => s + Number(p.premium), 0);
  const fmt = (n) => '₹' + n.toLocaleString('en-IN');
  const fmtL = (n) => n >= 100000 ? '₹' + (n / 100000).toFixed(1) + 'L' : fmt(n);

  const providerMap = {};
  activePolicies.forEach(p => {
    if (!providerMap[p.provider]) providerMap[p.provider] = { premium: 0, commission: 0, count: 0 };
    providerMap[p.provider].premium += Number(p.premium);
    providerMap[p.provider].commission += Math.round(Number(p.premium) * Number(p.commissionPct) / 100);
    providerMap[p.provider].count += 1;
  });
  const providers = Object.entries(providerMap).sort((a, b) => b[1].premium - a[1].premium);
  const maxPremium = Math.max(...providers.map(([, v]) => v.premium), 1);

  const typeMap = {};
  activePolicies.forEach(p => {
    if (!typeMap[p.type]) typeMap[p.type] = { premium: 0, count: 0, commission: 0 };
    typeMap[p.type].premium += Number(p.premium);
    typeMap[p.type].count += 1;
    typeMap[p.type].commission += Math.round(Number(p.premium) * Number(p.commissionPct) / 100);
  });
  const types = Object.entries(typeMap).sort((a, b) => b[1].premium - a[1].premium);
  const maxTypePremium = Math.max(...types.map(([, v]) => v.premium), 1);

  const commissionRows = activePolicies.map(p => ({ ...p, commAmt: Math.round(Number(p.premium) * Number(p.commissionPct) / 100), customer: customers.find(c => c.id === p.customerId) })).sort((a, b) => b.commAmt - a.commAmt);

  const leadStatuses = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Lost'];
  const leadCounts = leadStatuses.map(s => ({ label: s, count: leads.filter(l => l.status === s).length }));
  const maxLeadCount = Math.max(...leadCounts.map(l => l.count), 1);
  const leadColors = { New: '#3B82F6', Contacted: '#8B5CF6', Qualified: theme.accent, 'Proposal Sent': theme.success, Lost: '#9CA3AF' };

  const ts = (t) => ({ background: tab === t ? theme.primary : theme.cardBg, color: tab === t ? 'white' : theme.textMuted, border: `1px solid ${theme.border}` });

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'DM Serif Display, serif', color: theme.text }}>Reports</h1>
          <p className="text-sm" style={{ color: theme.textMuted }}>Business performance overview</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium" style={{ background: theme.accent }}><Download size={16} /> Export</button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 lg:grid-cols-4">
        {[
          { icon: IndianRupee, label: 'Yearly Premium', value: fmtL(totalYearly), sub: 'Active policies', color: theme.primary },
          { icon: IndianRupee, label: 'Monthly Premium', value: fmtL(totalMonthly), sub: 'Avg per month', color: '#3B82F6' },
          { icon: TrendingUp, label: 'Total Commission', value: fmtL(totalCommission), sub: 'Active policies', color: theme.accent },
          { icon: Shield, label: 'Active Policies', value: activePolicies.length, sub: `${policies.length} total`, color: theme.success },
        ].map(({ icon: Icon, label, value, sub, color }) => (
          <div key={label} className="rounded-2xl p-5 flex items-start gap-3" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: color + '18' }}><Icon size={18} style={{ color }} /></div>
            <div className="min-w-0"><p className="text-xl font-bold truncate" style={{ color: theme.text }}>{value}</p><p className="text-xs font-medium leading-tight" style={{ color: theme.textMuted }}>{label}</p><p className="text-xs" style={{ color: theme.textMuted + '99' }}>{sub}</p></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2">
        <div className="rounded-2xl p-5 text-white" style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})` }}>
          <div className="flex items-center gap-2 mb-3"><Heart size={16} style={{ color: theme.accentLight }} /><span className="text-sm opacity-70">Life Insurance Portfolio</span></div>
          <p className="text-3xl font-bold">{fmtL(lifeTotal)}</p>
          <p className="text-xs opacity-50 mt-1">{lifePolicies.length} active · {totalYearly ? Math.round(lifeTotal / totalYearly * 100) : 0}% of total</p>
          <div className="mt-3 rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <p className="text-xs opacity-60">Commission on Life</p>
            <p className="font-bold" style={{ color: theme.accentLight }}>{fmtL(lifePolicies.reduce((s, p) => s + Math.round(Number(p.premium) * Number(p.commissionPct) / 100), 0))}</p>
          </div>
        </div>
        <div className="rounded-2xl p-5 text-white" style={{ background: `linear-gradient(135deg, ${theme.success}cc, ${theme.success})` }}>
          <div className="flex items-center gap-2 mb-3"><Umbrella size={16} style={{ color: '#4ade80' }} /><span className="text-sm opacity-70">General Insurance Portfolio</span></div>
          <p className="text-3xl font-bold">{fmtL(generalTotal)}</p>
          <p className="text-xs opacity-50 mt-1">{generalPolicies.length} active · {totalYearly ? Math.round(generalTotal / totalYearly * 100) : 0}% of total</p>
          <div className="mt-3 rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <p className="text-xs opacity-60">Commission on General</p>
            <p className="font-bold text-white">{fmtL(generalPolicies.reduce((s, p) => s + Math.round(Number(p.premium) * Number(p.commissionPct) / 100), 0))}</p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-5 flex-wrap">
        {[{ id: 'premium', label: 'By Provider' }, { id: 'type', label: 'By Type' }, { id: 'commission', label: 'Commission Ledger' }, { id: 'leads', label: 'Lead Funnel' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className="px-4 py-2 rounded-xl text-sm font-medium transition" style={ts(t.id)}>{t.label}</button>
        ))}
      </div>

      {tab === 'premium' && (
        <div className="rounded-2xl p-5" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <h3 className="font-bold mb-4" style={{ color: theme.text }}>Premium by Provider</h3>
          <div className="space-y-3">
            {providers.map(([name, data]) => (
              <div key={name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium" style={{ color: theme.text }}>{name || 'Unknown'}</span>
                  <div className="text-right"><span className="text-sm font-bold" style={{ color: theme.text }}>{fmt(data.premium)}</span><span className="text-xs ml-2" style={{ color: theme.accent }}>Comm: {fmt(data.commission)}</span></div>
                </div>
                <div className="w-full h-2.5 rounded-full" style={{ background: theme.bg }}>
                  <div className="h-full rounded-full" style={{ width: `${(data.premium / maxPremium) * 100}%`, background: theme.accent }} />
                </div>
                <p className="text-xs mt-0.5" style={{ color: theme.textMuted }}>{data.count} {data.count === 1 ? 'policy' : 'policies'}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'type' && (
        <div className="rounded-2xl p-5" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <h3 className="font-bold mb-4" style={{ color: theme.text }}>Premium by Policy Type</h3>
          <div className="space-y-3">
            {types.map(([type, data]) => (
              <div key={type}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium" style={{ color: theme.text }}>{type}</span>
                  <div className="text-right"><span className="text-sm font-bold" style={{ color: theme.text }}>{fmt(data.premium)}</span><span className="text-xs ml-2" style={{ color: theme.accent }}>Comm: {fmt(data.commission)}</span></div>
                </div>
                <div className="w-full h-2.5 rounded-full" style={{ background: theme.bg }}>
                  <div className="h-full rounded-full" style={{ width: `${(data.premium / maxTypePremium) * 100}%`, background: LIFE_TYPES.includes(type) ? theme.primary : theme.success }} />
                </div>
                <p className="text-xs mt-0.5" style={{ color: theme.textMuted }}>{data.count} {data.count === 1 ? 'policy' : 'policies'} · {LIFE_TYPES.includes(type) ? '🛡 Life' : '☂ General'}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'commission' && (
        <div className="rounded-2xl overflow-hidden" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <div className="px-5 py-4 border-b" style={{ borderColor: theme.border }}>
            <h3 className="font-bold" style={{ color: theme.text }}>Commission Ledger</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: theme.bg }}>
                  {['Policy No.', 'Customer', 'Plan', 'Premium', 'Rate', 'Commission'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: theme.textMuted }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {commissionRows.map(p => (
                  <tr key={p.id} className="border-t hover:opacity-80 transition" style={{ borderColor: theme.border }}>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: theme.textMuted }}>{p.policyNo}</td>
                    <td className="px-4 py-3 font-medium" style={{ color: theme.text }}>{p.customer?.name}</td>
                    <td className="px-4 py-3" style={{ color: theme.textMuted }}>{p.plan}</td>
                    <td className="px-4 py-3 font-semibold" style={{ color: theme.text }}>{fmt(Number(p.premium))}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: theme.accent + '18', color: theme.accent }}>{p.commissionPct}%</span></td>
                    <td className="px-4 py-3 font-bold" style={{ color: theme.accent }}>{fmt(p.commAmt)}</td>
                  </tr>
                ))}
                <tr className="border-t-2" style={{ borderColor: theme.accent, background: theme.accent + '08' }}>
                  <td colSpan={5} className="px-4 py-3 font-bold text-right" style={{ color: theme.text }}>Total Commission</td>
                  <td className="px-4 py-3 font-bold text-lg" style={{ color: theme.accent }}>{fmt(totalCommission)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'leads' && (
        <div className="rounded-2xl p-5" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <h3 className="font-bold mb-6" style={{ color: theme.text }}>Lead Funnel</h3>
          <div className="flex items-end gap-3 h-40 mb-4">
            {leadCounts.map(({ label, count }) => (
              <div key={label} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-sm font-bold" style={{ color: leadColors[label] }}>{count}</span>
                <div className="w-full rounded-t-lg" style={{ height: `${Math.max((count / maxLeadCount) * 100, 4)}px`, background: leadColors[label], minHeight: '6px' }} />
                <span className="text-xs text-center leading-tight" style={{ color: theme.textMuted }}>{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {leadCounts.map(({ label, count }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: leadColors[label] }} />
                <span className="text-sm flex-1" style={{ color: theme.textMuted }}>{label}</span>
                <span className="text-sm font-bold" style={{ color: theme.text }}>{count}</span>
                <span className="text-xs" style={{ color: theme.textMuted }}>{leads.length ? Math.round(count / leads.length * 100) : 0}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
