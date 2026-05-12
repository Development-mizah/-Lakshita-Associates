import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function Modal({ title, onClose, children, size = 'md' }) {
  const { theme } = useTheme();
  const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} />
      <div className={`relative w-full ${widths[size]} rounded-2xl shadow-2xl overflow-hidden`}
        style={{ background: theme.cardBg, maxHeight: '90vh', overflowY: 'auto' }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: theme.border }}>
          <h3 className="font-bold text-lg" style={{ fontFamily: 'DM Serif Display, serif', color: theme.text }}>{title}</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:opacity-70 transition" style={{ color: theme.textMuted }}>
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
