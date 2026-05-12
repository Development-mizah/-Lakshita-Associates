import { Users, Shield, Bell, TrendingUp, IndianRupee, Heart, Umbrella, Calendar } from 'lucide-react';
import { useData } from '../store/DataContext';
import { useTheme } from '../context/ThemeContext';
import { LIFE_TYPES, GENERAL_TYPES } from '../data/mockData';
import ThemePicker from '../components/ThemePicker';

export default function Dashboard({ onNavigate }) {
  const { customers, policies, leads, followUps } = useData();
  const { theme } = useTheme();

  const activePolicies = policies.filter(p => p.status === 'Active');
  const lifePolicies = activePolicies.filter(p => LIFE_TYPES.includes(p.type));
  const generalPolicies = activePolicies.filter(p => GENERAL_TYPES.includes(p.type));
  const lifePremiumYearly = lifePolicies.reduce((s, p) => s + Number(p.premium), 0);
  const generalPremiumYearly = generalPolicies.reduce((s, p) => s + Number(p.premium), 0);
  const totalYearly = lifePremiumYearly + generalPremiumYearly;
  const totalMonthly = Math.round(totalYearly / 12);
  const totalCommission = Math.round(activePolicies.reduce((s, p) => s + (Number(p.premium) * Number(p.commissionPct) / 100), 0));

  const fmtL = (n) => n >= 100000 ? '₹' + (n / 100000).toFixed(1) + 'L' : '₹' + n.toLocaleString('en-IN');

  const statusColor = { New: '#3B82F6', Contacted: '#8B5CF6', Qualified: theme.accent, 'Proposal Sent': theme.success, Lost: '#9CA3AF' };
  const fuStatusColor = { Pending: '#3B82F6', 'Due Today': theme.warning, Overdue: theme.danger, Completed: theme.success };
  const priorityColor = { High: theme.danger, Medium: theme.warning, Low: theme.success };

  return (
    <div>
      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'DM Serif Display, serif', color: theme.text }}>Good Morning! 👋</h1>
          <p className="text-sm mt-1" style={{ color: theme.textMuted }}>Here's what's happening at Lakshita Associates today.</p>
        </div>
        <ThemePicker />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6 lg:grid-cols-4">
        {[
          { icon: Users, label: 'Active Customers', value: customers.filter(c => c.status === 'Active').length, sub: `${customers.length} total`, color: theme.primary },
          { icon: Shield, label: 'Active Policies', value: activePolicies.length, sub: `${policies.length} total`, color: theme.accent },
          { icon: Bell, label: 'Pending Follow-ups', value: followUps.filter(f => f.status !== 'Completed').length, sub: `${followUps.filter(f => f.status === 'Overdue').length} overdue`, color: theme.danger },
          { icon: TrendingUp, label: 'Active Leads', value: leads.filter(l => l.status !== 'Lost').length, sub: `${leads.length} total`, color: theme.success },
        ].map(({ icon: Icon, label, value, sub, color }) => (
          <div key={label} className="rounded-2xl p-5 shadow-sm flex items-start gap-3" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: color + '18' }}>
              <Icon size={20} style={{ color }} />
            </div>
            <div>
              <p className="text-2xl font-bold" style={{ color: theme.text }}>{value}</p>
              <p className="text-xs font-medium" style={{ color: theme.textMuted }}>{label}</p>
              <p className="text-xs" style={{ color: theme.textMuted + '99' }}>{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Premium Breakdown */}
      <div className="rounded-2xl p-6 mb-6 text-white" style={{ background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryLight} 100%)` }}>
        <p className="text-xs opacity-60 mb-4 uppercase tracking-wider">Premium Under Management</p>
        <div className="grid grid-cols-2 gap-4 mb-5 lg:grid-cols-4">
          {[
            { icon: Heart, label: 'Life Insurance', value: fmtL(lifePremiumYearly), sub: `${lifePolicies.length} policies/yr`, color: theme.accentLight, bg: theme.accent + '25' },
            { icon: Umbrella, label: 'General Insurance', value: fmtL(generalPremiumYearly), sub: `${generalPolicies.length} policies/yr`, color: '#4ade80', bg: theme.success + '30' },
            { icon: Calendar, label: 'Monthly Total', value: fmtL(totalMonthly), sub: 'avg per month', color: '#93c5fd', bg: '#3B82F625' },
            { icon: IndianRupee, label: 'Yearly Total', value: fmtL(totalYearly), sub: 'all active', color: '#e2e8f0', bg: '#ffffff12' },
          ].map(({ icon: Icon, label, value, sub, color, bg }) => (
            <div key={label} className="rounded-xl p-4" style={{ background: bg, border: `1px solid ${color}30` }}>
              <div className="flex items-center gap-2 mb-2"><Icon size={14} style={{ color }} /><span className="text-xs opacity-70">{label}</span></div>
              <p className="text-xl font-bold">{value}</p>
              <p className="text-xs opacity-50 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div>
            <p className="text-xs opacity-60">Total Commission Earned (Active Policies)</p>
            <p className="text-2xl font-bold mt-0.5" style={{ color: theme.accentLight }}>{fmtL(totalCommission)}</p>
          </div>
          <div className="opacity-20"><Shield size={48} /></div>
        </div>
      </div>

      {/* Split bar */}
      <div className="rounded-2xl border p-5 mb-6" style={{ background: theme.cardBg, borderColor: theme.border }}>
        <p className="text-sm font-semibold mb-3" style={{ color: theme.text }}>Premium Split — Life vs General</p>
        <div className="flex rounded-full overflow-hidden h-4 mb-2">
          <div style={{ width: `${totalYearly ? (lifePremiumYearly / totalYearly) * 100 : 50}%`, background: theme.accent }} />
          <div style={{ width: `${totalYearly ? (generalPremiumYearly / totalYearly) * 100 : 50}%`, background: theme.success }} />
        </div>
        <div className="flex justify-between text-xs" style={{ color: theme.textMuted }}>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: theme.accent }} /> Life {totalYearly ? Math.round(lifePremiumYearly / totalYearly * 100) : 0}%</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: theme.success }} /> General {totalYearly ? Math.round(generalPremiumYearly / totalYearly * 100) : 0}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl shadow-sm" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: theme.border }}>
            <h2 className="font-bold text-sm" style={{ color: theme.text }}>Upcoming Follow-ups</h2>
            <button onClick={() => onNavigate('followups')} className="text-xs font-medium px-3 py-1 rounded-full" style={{ background: theme.accent + '22', color: theme.accent }}>View all</button>
          </div>
          {followUps.filter(f => f.status !== 'Completed').slice(0, 4).map(f => (
            <div key={f.id} className="px-5 py-3 flex items-center gap-3 border-b last:border-0" style={{ borderColor: theme.border + '55' }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: priorityColor[f.priority] }}>{f.customerName[0]}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{ color: theme.text }}>{f.customerName}</p>
                <p className="text-xs truncate" style={{ color: theme.textMuted }}>{f.type} · {f.date}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full font-medium flex-shrink-0" style={{ background: fuStatusColor[f.status] + '18', color: fuStatusColor[f.status] }}>{f.status}</span>
            </div>
          ))}
        </div>
        <div className="rounded-2xl shadow-sm" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: theme.border }}>
            <h2 className="font-bold text-sm" style={{ color: theme.text }}>Recent Leads</h2>
            <button onClick={() => onNavigate('leads')} className="text-xs font-medium px-3 py-1 rounded-full" style={{ background: theme.accent + '22', color: theme.accent }}>View all</button>
          </div>
          {leads.slice(0, 4).map(l => (
            <div key={l.id} className="px-5 py-3 flex items-center gap-3 border-b last:border-0" style={{ borderColor: theme.border + '55' }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: statusColor[l.status] }}>{l.name[0]}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{ color: theme.text }}>{l.name}</p>
                <p className="text-xs truncate" style={{ color: theme.textMuted }}>{l.interest} · {l.source}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full font-medium flex-shrink-0" style={{ background: statusColor[l.status] + '18', color: statusColor[l.status] }}>{l.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
