import { useState } from 'react';
import { Search, Plus, Phone, TrendingUp } from 'lucide-react';
import { useData } from '../store/DataContext';
import { useTheme } from '../context/ThemeContext';
import LeadModal from '../components/modals/LeadModal';

const kanbanOrder = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Lost'];
const sourceColor = { Referral: '#C8993A', 'Walk-in': '#2E7D5E', 'Social Media': '#8B5CF6', Website: '#3B82F6', 'Cold Call': '#6B7280' };

export default function LeadsPage() {
  const { leads } = useData();
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const [view, setView] = useState('list');
  const [modal, setModal] = useState(null);
  const statusColor = { New: '#3B82F6', Contacted: '#8B5CF6', Qualified: theme.accent, 'Proposal Sent': theme.success, Lost: '#9CA3AF' };

  const filtered = leads.filter(l =>
    l.name?.toLowerCase().includes(search.toLowerCase()) || l.phone?.includes(search) || l.interest?.toLowerCase().includes(search.toLowerCase()) || l.source?.toLowerCase().includes(search.toLowerCase())
  );

  const Card = ({ l, compact }) => (
    <div className="rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }} onClick={() => setModal(l)}>
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ background: statusColor[l.status] }}>{l.name[0]}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1">
            <p className="font-semibold text-sm" style={{ color: theme.text }}>{l.name}</p>
            {!compact && <span className="text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0" style={{ background: statusColor[l.status] + '18', color: statusColor[l.status] }}>{l.status}</span>}
          </div>
          <div className="flex items-center gap-2 mt-1"><span className="text-xs flex items-center gap-1" style={{ color: theme.textMuted }}><Phone size={10} />{l.phone}</span></div>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: (sourceColor[l.source] || theme.textMuted) + '18', color: sourceColor[l.source] || theme.textMuted }}>{l.source}</span>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: theme.bg, color: theme.textMuted }}>{l.interest}</span>
          </div>
          {!compact && <p className="text-xs mt-2" style={{ color: theme.textMuted }}>{l.notes}</p>}
          {!compact && <p className="text-xs mt-1" style={{ color: theme.textMuted }}>{l.assignedTo} · {l.createdDate}</p>}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {modal && <LeadModal lead={modal === 'add' ? null : modal} onClose={() => setModal(null)} />}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'DM Serif Display, serif', color: theme.text }}>Leads</h1>
          <p className="text-sm" style={{ color: theme.textMuted }}>{leads.length} total</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-xl overflow-hidden" style={{ border: `1px solid ${theme.border}`, background: theme.cardBg }}>
            {['list', 'kanban'].map(v => <button key={v} onClick={() => setView(v)} className="px-4 py-2 text-sm font-medium capitalize" style={{ background: view === v ? theme.primary : 'transparent', color: view === v ? 'white' : theme.textMuted }}>{v}</button>)}
          </div>
          <button onClick={() => setModal('add')} className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium" style={{ background: theme.accent }}><Plus size={16} /> Add Lead</button>
        </div>
      </div>

      <div className="flex gap-3 mb-6 overflow-x-auto pb-1">
        {kanbanOrder.map(s => (
          <div key={s} className="rounded-xl px-4 py-3 text-center flex-shrink-0 min-w-24" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
            <p className="text-2xl font-bold" style={{ color: statusColor[s] }}>{leads.filter(l => l.status === s).length}</p>
            <p className="text-xs leading-tight mt-0.5" style={{ color: theme.textMuted }}>{s}</p>
          </div>
        ))}
      </div>

      <div className="relative mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: theme.textMuted }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search leads..."
          className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none shadow-sm" style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, color: theme.text }} />
      </div>

      {view === 'list' ? (
        <div className="grid grid-cols-1 gap-4">{filtered.map(l => <Card key={l.id} l={l} />)}</div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {kanbanOrder.map(status => {
            const items = filtered.filter(l => l.status === status);
            return (
              <div key={status} className="flex-shrink-0 w-64">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full" style={{ background: statusColor[status] }} />
                  <span className="text-sm font-semibold" style={{ color: theme.text }}>{status}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded-full text-white ml-auto" style={{ background: statusColor[status] }}>{items.length}</span>
                </div>
                <div className="space-y-3 p-1 rounded-xl" style={{ background: statusColor[status] + '08', minHeight: '100px' }}>
                  {items.map(l => <Card key={l.id} l={l} compact />)}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {filtered.length === 0 && <div className="text-center py-16" style={{ color: theme.textMuted }}><TrendingUp size={48} className="mx-auto mb-3 opacity-30" /><p>No leads found</p></div>}
    </div>
  );
}
