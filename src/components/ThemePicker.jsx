import { useState } from 'react';
import { Palette, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemePicker() {
  const { theme, themeKey, setThemeKey, themes } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition hover:opacity-80"
        style={{ background: theme.accent, color: '#fff' }}>
        <Palette size={15} />
        <span>Theme</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-11 z-40 rounded-2xl shadow-2xl p-4 w-72 border"
            style={{ background: theme.cardBg, borderColor: theme.border }}>
            <p className="text-xs font-semibold mb-3" style={{ color: theme.textMuted }}>Choose Color Theme</p>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(themes).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => { setThemeKey(key); setOpen(false); }}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border transition hover:opacity-90 text-left"
                  style={{
                    background: themeKey === key ? t.primary : t.bg,
                    borderColor: themeKey === key ? t.accent : t.border,
                    outline: themeKey === key ? `2px solid ${t.accent}` : 'none',
                  }}>
                  {/* Color swatches */}
                  <div className="flex gap-1 flex-shrink-0">
                    <span className="w-4 h-4 rounded-full" style={{ background: t.primary }} />
                    <span className="w-4 h-4 rounded-full" style={{ background: t.accent }} />
                  </div>
                  <span className="text-xs font-medium truncate"
                    style={{ color: themeKey === key ? '#fff' : t.text }}>
                    {t.emoji} {t.name}
                  </span>
                  {themeKey === key && <Check size={12} className="ml-auto flex-shrink-0" style={{ color: t.accent }} />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
