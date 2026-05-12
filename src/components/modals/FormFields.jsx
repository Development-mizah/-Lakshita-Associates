import { useTheme } from '../../context/ThemeContext';

export function Field({ label, children }) {
  const { theme } = useTheme();
  return (
    <div>
      <label className="block text-xs font-semibold mb-1" style={{ color: theme.textMuted }}>{label}</label>
      {children}
    </div>
  );
}

export function Input({ label, ...props }) {
  const { theme } = useTheme();
  const input = (
    <input {...props}
      className="w-full px-3 py-2 rounded-xl border text-sm outline-none transition"
      style={{ borderColor: theme.border, background: theme.bg, color: theme.text }}
      onFocus={e => e.target.style.borderColor = theme.accent}
      onBlur={e => e.target.style.borderColor = theme.border}
    />
  );
  return label ? <Field label={label}>{input}</Field> : input;
}

export function Select({ label, options, ...props }) {
  const { theme } = useTheme();
  const sel = (
    <select {...props}
      className="w-full px-3 py-2 rounded-xl border text-sm outline-none"
      style={{ borderColor: theme.border, background: theme.bg, color: theme.text }}>
      {options.map(o => typeof o === 'string' ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
  return label ? <Field label={label}>{sel}</Field> : sel;
}

export function Textarea({ label, ...props }) {
  const { theme } = useTheme();
  const ta = (
    <textarea {...props} rows={3}
      className="w-full px-3 py-2 rounded-xl border text-sm outline-none resize-none"
      style={{ borderColor: theme.border, background: theme.bg, color: theme.text }} />
  );
  return label ? <Field label={label}>{ta}</Field> : ta;
}

export function FormGrid({ children, cols = 2 }) {
  return <div className={`grid gap-4 ${cols === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>{children}</div>;
}

export function FormActions({ onClose, onSave, saveLabel = 'Save', danger = false, onDelete }) {
  const { theme } = useTheme();
  return (
    <div className="flex items-center justify-between mt-6 pt-4 border-t" style={{ borderColor: theme.border }}>
      <div>
        {onDelete && (
          <button onClick={onDelete} className="px-4 py-2 rounded-xl text-sm font-medium text-white"
            style={{ background: theme.danger }}>
            Delete
          </button>
        )}
      </div>
      <div className="flex gap-3">
        <button onClick={onClose} className="px-4 py-2 rounded-xl text-sm font-medium"
          style={{ background: theme.bg, color: theme.textMuted, border: `1px solid ${theme.border}` }}>
          Cancel
        </button>
        <button onClick={onSave} className="px-5 py-2 rounded-xl text-sm font-medium text-white"
          style={{ background: danger ? theme.danger : theme.accent }}>
          {saveLabel}
        </button>
      </div>
    </div>
  );
}
