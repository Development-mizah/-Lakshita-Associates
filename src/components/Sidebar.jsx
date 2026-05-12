import { Users, Shield, Bell, TrendingUp, LayoutDashboard, ChevronRight, ChevronLeft, RefreshCw, BarChart2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'policies', label: 'Policies', icon: Shield },
  { id: 'renewals', label: 'Renewals', icon: RefreshCw },
  { id: 'followups', label: 'Follow Ups', icon: Bell },
  { id: 'leads', label: 'Leads', icon: TrendingUp },
  { id: 'reports', label: 'Reports', icon: BarChart2 },
];

export default function Sidebar({ active, onNavigate, collapsed, onToggle }) {
  const { theme } = useTheme();
  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col z-50 transition-all duration-300"
      style={{ background: theme.sidebar, width: collapsed ? '72px' : '240px' }}>
      <div className="px-4 py-5 border-b flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
        {!collapsed ? (
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: theme.accent }}>LA</div>
            <div className="min-w-0">
              <p className="font-bold text-white text-sm leading-tight">Lakshita</p>
              <p className="text-xs" style={{ color: theme.accentLight }}>Associates</p>
            </div>
          </div>
        ) : (
          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm mx-auto" style={{ background: theme.accent }}>LA</div>
        )}
        <button onClick={onToggle} className="p-1.5 rounded-lg transition flex-shrink-0" style={{ color: 'rgba(255,255,255,0.4)' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="flex-1 py-4 px-2 overflow-y-auto">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button key={id} onClick={() => onNavigate(id)} title={collapsed ? label : ''}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-lg mb-1 transition-all text-left"
              style={{ background: isActive ? theme.accent : 'transparent', color: isActive ? '#fff' : 'rgba(255,255,255,0.55)', justifyContent: collapsed ? 'center' : 'flex-start' }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}>
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && <span className="text-sm font-medium">{label}</span>}
              {!collapsed && isActive && <ChevronRight size={14} className="ml-auto" />}
            </button>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="px-4 py-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>© 2026 Lakshita Associates</p>
        </div>
      )}
    </aside>
  );
}
