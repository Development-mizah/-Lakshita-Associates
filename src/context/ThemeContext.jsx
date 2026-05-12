import { createContext, useContext, useState, useEffect } from 'react';

export const themes = {
  navy_gold: { name: 'Navy & Gold', emoji: '🏛️', primary: '#0B1F3A', primaryLight: '#152D50', accent: '#C8993A', accentLight: '#E8B84B', bg: '#F8F4EE', cardBg: '#ffffff', border: '#fde68a', text: '#0B1F3A', textMuted: '#6B7280', sidebar: '#0B1F3A', success: '#2E7D5E', danger: '#C0392B', warning: '#D97706' },
  emerald: { name: 'Emerald', emoji: '💚', primary: '#064E3B', primaryLight: '#065F46', accent: '#10B981', accentLight: '#34D399', bg: '#F0FDF4', cardBg: '#ffffff', border: '#A7F3D0', text: '#064E3B', textMuted: '#6B7280', sidebar: '#064E3B', success: '#059669', danger: '#DC2626', warning: '#D97706' },
  royal_purple: { name: 'Royal Purple', emoji: '👑', primary: '#3B0764', primaryLight: '#4C1D95', accent: '#A855F7', accentLight: '#C084FC', bg: '#FAF5FF', cardBg: '#ffffff', border: '#E9D5FF', text: '#3B0764', textMuted: '#6B7280', sidebar: '#3B0764', success: '#2E7D5E', danger: '#C0392B', warning: '#D97706' },
  crimson: { name: 'Crimson', emoji: '🔴', primary: '#7F1D1D', primaryLight: '#991B1B', accent: '#EF4444', accentLight: '#F87171', bg: '#FFF5F5', cardBg: '#ffffff', border: '#FECACA', text: '#7F1D1D', textMuted: '#6B7280', sidebar: '#7F1D1D', success: '#2E7D5E', danger: '#991B1B', warning: '#D97706' },
  ocean: { name: 'Ocean Blue', emoji: '🌊', primary: '#0C4A6E', primaryLight: '#075985', accent: '#0EA5E9', accentLight: '#38BDF8', bg: '#F0F9FF', cardBg: '#ffffff', border: '#BAE6FD', text: '#0C4A6E', textMuted: '#6B7280', sidebar: '#0C4A6E', success: '#2E7D5E', danger: '#C0392B', warning: '#D97706' },
  slate: { name: 'Slate Dark', emoji: '🌑', primary: '#0F172A', primaryLight: '#1E293B', accent: '#64748B', accentLight: '#94A3B8', bg: '#F1F5F9', cardBg: '#ffffff', border: '#E2E8F0', text: '#0F172A', textMuted: '#64748B', sidebar: '#0F172A', success: '#2E7D5E', danger: '#C0392B', warning: '#D97706' },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeKey, setThemeKey] = useState(() => localStorage.getItem('lakshita_theme') || 'navy_gold');
  const theme = themes[themeKey] || themes.navy_gold;

  useEffect(() => {
    localStorage.setItem('lakshita_theme', themeKey);
    const root = document.documentElement;
    Object.entries(theme).forEach(([k, v]) => {
      if (typeof v === 'string') root.style.setProperty(`--t-${k}`, v);
    });
    document.body.style.background = theme.bg;
  }, [themeKey, theme]);

  return (
    <ThemeContext.Provider value={{ theme, themeKey, setThemeKey, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() { return useContext(ThemeContext); }
