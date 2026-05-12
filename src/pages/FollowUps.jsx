import { useState } from 'react';
import { Search, Plus, Bell, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useData } from '../store/DataContext';
import { useTheme } from '../context/ThemeContext';
import FollowUpModal from '../components/modals/FollowUpModal';

const statusIcon = { Pending: Clock, 'Due Today': Bell, Overdue: AlertTriangle, Completed: CheckCircle2 };
const typeColor = { 'Premium Reminder': '#C8993A', 'Policy Renewal': '#3B82F6', 'Lead Follow-up': '#8B5CF6', 'Document Collection': '#6B7280', 'Proposal Follow-up': '#2E7D5E', 'Claim Assistance': '#C0392B', General: '#9CA3AF' };

export default function FollowUpsPage() {
  const { followUps, dispatch } = useData();
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(null);

  const statusColor = { Pending: '#3B82F6', 'Due Today': theme.warning, Overdue: theme.danger, Completed: theme.success };
  const priorityColor = { High: theme.danger, Medium: theme.warning, Low: theme.success };

  const markCompleted = (id) => dispatch({ type: 'UPDATE_FOLLOWUP', payload: { id, status: 'Completed' } });

  const filtered = followUps.filter(f => {
    const ms = f.customerName?.toLowerCase().includes(search.toLowerCase()) || f.type?.toLowerCase().includes(search.toLowerCase()) || f.notes?.toLowerCase().includes(search.toLowerCase());
    return ms && (filter === 'All' || f.status === filter);
  });

  const groups = [
    { label: 'Overdue', items: filtered.filter(f => f.status === 'Overdue'), color: theme.danger },
    { label: 'Due Today', items: filtered.filter(f => f.status === 'Due Today'), color: theme.warning },
    { label: 'Upcoming', items: filtered.filter(f => f.status === 'Pending'), color: '#3B82F6' },
    { label: 'Completed', items: filtered.filter(f => f.status === 'Completed'), color: theme.success },
  ].filter(g => g.items.length > 0);

  const Card = ({ f }) => {
    const SIcon = statusIcon[f.status] || Bell;
    const sc = statusColor[f.status] || theme.textMuted;
    return (
      <div className="rounded-xl p-4 hover:shadow-sm transition-shadow cursor-pointer" style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, borderLeft: `4px solid ${sc}` }} onClick={() => setModal(f)}>
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ background: priorityColor[f.priority] }}>{f.customerName?.[0] || '?'}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <p className="font-semibold text-sm" style={{ color: theme.text }}>{f.customerName}</p>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium inline-block mt-0.5" style={{ background: (typeColor[f.type] || theme.textMuted) + '18', color: typeColor[f.type] || theme.textMuted }}>{f.type}</span>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: priorityColor[f.priority] + '18', color: priorityColor[f.priority] }}>{f.priority}</span>
                <span className="flex items-center gap-1 text-xs font-medium" style={{ color: sc }}><SIcon size={12} />{f.status}</span>
              </div>
            </div>
            <p className="text-xs mt-2" style={{ color: theme.textMuted }}>{f.notes}</p>
            <div className="flex items-center gap-4 mt-2 flex-wrap">
              <span className="text-xs" style={{ color: theme.textMuted }}>📅 {f.date} at {f.time}</span>
              {f.linkedPolicy && <span className="text-xs font-mono" style={{ color: theme.accent }}>📋 {f.linkedPolicy}</span>}
            </div>
          </div>
          {f.status !== 'Completed' && (
            <button onClick={e => { e.stopPropagation(); markCompleted(f.id); }} className="text-xs px-3 py-1.5 rounded-lg text-white flex-shrink-0" style={{ background: theme.success }}>Done</button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div>
      {modal && <FollowUpModal followUp={modal === 'add' ? null : modal} onClose={() => setModal(null)} />}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'DM Serif Display, serif', color: theme.text }}>Follow Ups</h1>
          <p className="text-sm" style={{ color: theme.textMuted }}>{followUps.length} total</p>
        </div>
        <button onClick={() => setModal('add')} className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium" style={{ background: theme.accent }}><Plus size={16} /> Schedule</button>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {Object.entries(statusColor).map(([s, color]) => (
          <div key={s} className="rounded-xl p-3 text-center cursor-pointer hover:shadow-sm transition" onClick={() => setFilter(filter === s ? 'All' : s)}
            style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, outline: filter === s ? `2px solid ${color}` : 'none' }}>
            <p className="text-xl font-bold" style={{ color }}>{followUps.filter(f => f.status === s).length}</p>
            <p className="text-xs leading-tight mt-0.5" style={{ color: theme.textMuted }}>{s}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: theme.textMuted }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search follow-ups..."
            className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none shadow-sm" style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, color: theme.text }} />
        </div>
        {['All', 'Overdue', 'Due Today', 'Pending', 'Completed'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className="px-3 py-2 rounded-xl text-sm font-medium transition"
            style={{ background: filter === f ? theme.primary : theme.cardBg, color: filter === f ? 'white' : theme.textMuted, border: `1px solid ${theme.border}` }}>{f}</button>
        ))}
      </div>

      {filter === 'All' ? groups.map(({ label, items, color }) => (
        <div key={label} className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-bold" style={{ color }}>{label}</span>
            <span className="text-xs px-2 py-0.5 rounded-full text-white font-medium" style={{ background: color }}>{items.length}</span>
          </div>
          <div className="grid grid-cols-1 gap-3">{items.map(f => <Card key={f.id} f={f} />)}</div>
        </div>
      )) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map(f => <Card key={f.id} f={f} />)}
          {filtered.length === 0 && <div className="text-center py-16" style={{ color: theme.textMuted }}><Bell size={48} className="mx-auto mb-3 opacity-30" /><p>No follow-ups found</p></div>}
        </div>
      )}
    </div>
  );
}
