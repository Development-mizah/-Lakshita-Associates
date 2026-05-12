import { useState, useRef } from 'react';
import { Search, Plus, Phone, Mail, MapPin, Calendar, ArrowLeft, Shield, ChevronRight, ChevronDown, ChevronUp, Users, FileText, Upload, Trash2, Download, Edit2 } from 'lucide-react';
import { useData } from '../store/DataContext';
import { useTheme } from '../context/ThemeContext';
import CustomerModal from '../components/modals/CustomerModal';
import PolicyModal from '../components/modals/PolicyModal';

function Avatar({ initials, theme, size = 'md' }) {
  const s = { sm: 'w-9 h-9 text-sm', md: 'w-14 h-14 text-lg', lg: 'w-20 h-20 text-2xl' };
  return <div className={`${s[size]} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`} style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})` }}>{initials}</div>;
}

function Section({ title, icon: Icon, children, defaultOpen = true, count, theme }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl overflow-hidden mb-4" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
      <button onClick={() => setOpen(v => !v)} className="w-full flex items-center justify-between px-5 py-4 hover:opacity-80 transition">
        <div className="flex items-center gap-2">
          <Icon size={16} style={{ color: theme.accent }} />
          <span className="font-semibold text-sm" style={{ color: theme.text }}>{title}</span>
          {count !== undefined && <span className="text-xs px-2 py-0.5 rounded-full text-white font-medium" style={{ background: theme.accent }}>{count}</span>}
        </div>
        {open ? <ChevronUp size={16} style={{ color: theme.textMuted }} /> : <ChevronDown size={16} style={{ color: theme.textMuted }} />}
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </div>
  );
}

function FamilySection({ customer, theme }) {
  const { dispatch } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', relation: 'Wife', dob: '', phone: '', insured: false });
  const relationColor = { Wife: '#EC4899', Husband: '#8B5CF6', Son: '#3B82F6', Daughter: '#F59E0B', Father: theme.primary, Mother: theme.success };

  return (
    <Section title="Family Members" icon={Users} count={customer.family.length} theme={theme}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {customer.family.map(m => (
          <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl border" style={{ borderColor: theme.border }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ background: relationColor[m.relation] || theme.textMuted }}>{m.name[0]}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold truncate" style={{ color: theme.text }}>{m.name}</p>
                {m.insured && <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: theme.success + '18', color: theme.success }}>Insured</span>}
              </div>
              <p className="text-xs" style={{ color: theme.textMuted }}>{m.relation} · {m.dob}</p>
            </div>
            <button onClick={() => dispatch({ type: 'DELETE_FAMILY', customerId: customer.id, memberId: m.id })} className="p-1 rounded hover:opacity-70"><Trash2 size={13} style={{ color: theme.danger }} /></button>
          </div>
        ))}
      </div>
      {!showAdd ? (
        <button onClick={() => setShowAdd(true)} className="mt-3 flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl border-2 border-dashed w-full justify-center" style={{ borderColor: theme.accent, color: theme.accent }}>
          <Plus size={14} /> Add Family Member
        </button>
      ) : (
        <div className="mt-3 p-4 rounded-xl border" style={{ borderColor: theme.border, background: theme.bg }}>
          <p className="text-sm font-semibold mb-3" style={{ color: theme.text }}>Add Family Member</p>
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Full Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="col-span-2 px-3 py-2 rounded-lg border text-sm outline-none" style={{ borderColor: theme.border, background: theme.cardBg, color: theme.text }} />
            <select value={form.relation} onChange={e => setForm(p => ({ ...p, relation: e.target.value }))} className="px-3 py-2 rounded-lg border text-sm outline-none" style={{ borderColor: theme.border, background: theme.cardBg, color: theme.text }}>
              {['Wife', 'Husband', 'Son', 'Daughter', 'Father', 'Mother', 'Brother', 'Sister', 'Other'].map(r => <option key={r}>{r}</option>)}
            </select>
            <input type="date" value={form.dob} onChange={e => setForm(p => ({ ...p, dob: e.target.value }))} className="px-3 py-2 rounded-lg border text-sm outline-none" style={{ borderColor: theme.border, background: theme.cardBg, color: theme.text }} />
            <input placeholder="Phone (optional)" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} className="px-3 py-2 rounded-lg border text-sm outline-none" style={{ borderColor: theme.border, background: theme.cardBg, color: theme.text }} />
            <label className="flex items-center gap-2 text-sm" style={{ color: theme.textMuted }}>
              <input type="checkbox" checked={form.insured} onChange={e => setForm(p => ({ ...p, insured: e.target.checked }))} /> Already Insured
            </label>
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={() => { if (form.name.trim()) { dispatch({ type: 'ADD_FAMILY', customerId: customer.id, payload: form }); setForm({ name: '', relation: 'Wife', dob: '', phone: '', insured: false }); setShowAdd(false); } }} className="px-4 py-2 rounded-lg text-white text-sm font-medium" style={{ background: theme.accent }}>Save</button>
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: theme.bg, color: theme.textMuted }}>Cancel</button>
          </div>
        </div>
      )}
    </Section>
  );
}

function DocumentsSection({ customer, theme }) {
  const { dispatch } = useData();
  const fileRef = useRef();
  const [dragOver, setDragOver] = useState(false);
  const [docType, setDocType] = useState('Policy Document');
  const [policyNo, setPolicyNo] = useState('');
  const docTypeColor = { 'Policy Document': theme.accent, 'KYC': '#3B82F6', 'Financial': theme.success, 'Medical': theme.danger, 'Other': theme.textMuted };

  const handleFiles = (files) => {
    Array.from(files).forEach(file => {
      const doc = { id: Date.now() + Math.random(), name: file.name, type: docType, uploadedOn: new Date().toISOString().split('T')[0], size: (file.size / (1024 * 1024)).toFixed(1) + ' MB', policyNo: policyNo || null };
      dispatch({ type: 'UPDATE_CUSTOMER', payload: { ...customer, documents: [...customer.documents, doc] } });
    });
    setPolicyNo('');
  };

  const deleteDoc = (docId) => {
    dispatch({ type: 'UPDATE_CUSTOMER', payload: { ...customer, documents: customer.documents.filter(d => d.id !== docId) } });
  };

  return (
    <Section title="Policy Documents" icon={FileText} count={customer.documents.length} theme={theme}>
      <div onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)}
        onDrop={e => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
        onClick={() => fileRef.current.click()}
        className="border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition mb-4"
        style={{ borderColor: dragOver ? theme.accent : theme.border, background: dragOver ? theme.accent + '08' : theme.bg }}>
        <Upload size={24} className="mx-auto mb-2" style={{ color: theme.accent }} />
        <p className="text-sm font-medium" style={{ color: theme.text }}>Drop files or <span style={{ color: theme.accent }}>browse</span></p>
        <p className="text-xs mt-1" style={{ color: theme.textMuted }}>PDF, JPG, PNG</p>
        <input ref={fileRef} type="file" multiple accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={e => handleFiles(e.target.files)} />
      </div>
      <div className="flex gap-3 mb-4 flex-wrap">
        <select value={docType} onChange={e => setDocType(e.target.value)} className="px-3 py-2 rounded-lg border text-sm outline-none flex-1" style={{ borderColor: theme.border, background: theme.cardBg, color: theme.text }}>
          {Object.keys(docTypeColor).map(t => <option key={t}>{t}</option>)}
        </select>
        <input placeholder="Link Policy No. (optional)" value={policyNo} onChange={e => setPolicyNo(e.target.value)} className="px-3 py-2 rounded-lg border text-sm outline-none flex-1" style={{ borderColor: theme.border, background: theme.cardBg, color: theme.text }} />
      </div>
      {customer.documents.length === 0 ? <p className="text-center text-sm py-4" style={{ color: theme.textMuted }}>No documents yet</p> : (
        <div className="space-y-2">
          {customer.documents.map(doc => {
            const tc = docTypeColor[doc.type] || theme.textMuted;
            return (
              <div key={doc.id} className="flex items-center gap-3 p-3 rounded-xl border group hover:opacity-90 transition" style={{ borderColor: theme.border }}>
                <span className="text-2xl">{doc.name.endsWith('.pdf') ? '📄' : doc.name.match(/\.(jpg|jpeg|png)$/i) ? '🖼️' : '📎'}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: theme.text }}>{doc.name}</p>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: tc + '18', color: tc }}>{doc.type}</span>
                    <span className="text-xs" style={{ color: theme.textMuted }}>{doc.size} · {doc.uploadedOn}</span>
                    {doc.policyNo && <span className="text-xs font-mono" style={{ color: theme.accent }}>📋 {doc.policyNo}</span>}
                  </div>
                </div>
                <button onClick={() => deleteDoc(doc.id)} className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition"><Trash2 size={14} style={{ color: theme.danger }} /></button>
              </div>
            );
          })}
        </div>
      )}
    </Section>
  );
}

function CustomerDetail({ customerId, onBack }) {
  const { customers, policies: allPolicies, dispatch } = useData();
  const { theme } = useTheme();
  const customer = customers.find(c => c.id === customerId);
  const [editOpen, setEditOpen] = useState(false);
  const [policyModal, setPolicyModal] = useState(null); // null | 'add' | policy obj

  if (!customer) return <div><button onClick={onBack} className="text-sm mb-4" style={{ color: theme.textMuted }}>← Back</button><p>Customer not found.</p></div>;

  const custPolicies = allPolicies.filter(p => (customer.policies || []).includes(p.id));
  const activePolicies = custPolicies.filter(p => p.status === 'Active');
  const totalSA = activePolicies.reduce((s, p) => s + Number(p.sumAssured), 0);
  const totalPremium = activePolicies.reduce((s, p) => s + Number(p.premium), 0);
  const statusC = customer.status === 'Active' ? theme.success : theme.textMuted;

  return (
    <div>
      {editOpen && <CustomerModal customer={customer} onClose={() => setEditOpen(false)} />}
      {policyModal && <PolicyModal policy={policyModal === 'add' ? null : policyModal} preCustomerId={customer.id} onClose={() => setPolicyModal(null)} />}

      <button onClick={onBack} className="flex items-center gap-2 text-sm mb-5 hover:opacity-70 transition" style={{ color: theme.textMuted }}>
        ← Back to Customers
      </button>

      <div className="rounded-2xl p-5 mb-4" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
        <div className="flex items-start gap-4">
          <Avatar initials={customer.avatar} theme={theme} size="lg" />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div>
                <h2 className="text-2xl font-bold" style={{ fontFamily: 'DM Serif Display, serif', color: theme.text }}>{customer.name}</h2>
                <p className="text-sm" style={{ color: theme.textMuted }}>{customer.occupation}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm px-3 py-1 rounded-full font-medium" style={{ background: statusC + '18', color: statusC }}>{customer.status}</span>
                <button onClick={() => setEditOpen(true)} className="p-2 rounded-xl hover:opacity-80 transition" style={{ background: theme.accent + '18' }}><Edit2 size={14} style={{ color: theme.accent }} /></button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-1.5 mt-3 sm:grid-cols-2">
              {[[Phone, customer.phone], [Mail, customer.email], [Calendar, `DOB: ${customer.dob}`], [Calendar, `Joined: ${customer.joinedDate}`]].map(([Icon, text], i) => (
                <div key={i} className="flex items-center gap-2 text-sm" style={{ color: theme.textMuted }}><Icon size={13} style={{ color: theme.accent, flexShrink: 0 }} />{text}</div>
              ))}
              <div className="flex items-start gap-2 text-sm col-span-2" style={{ color: theme.textMuted }}><MapPin size={13} style={{ color: theme.accent, marginTop: 3, flexShrink: 0 }} />{customer.address}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[['Policies', custPolicies.length], ['Coverage', `₹${(totalSA / 100000).toFixed(0)}L`], ['Premium/Yr', `₹${totalPremium.toLocaleString('en-IN')}`]].map(([label, value]) => (
          <div key={label} className="rounded-xl p-3 text-center" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
            <p className="text-xl font-bold" style={{ color: theme.text }}>{value}</p>
            <p className="text-xs" style={{ color: theme.textMuted }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Policies section */}
      <Section title="Policy Details" icon={Shield} count={custPolicies.length} theme={theme}>
        <button onClick={() => setPolicyModal('add')} className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl border-2 border-dashed w-full justify-center mb-4" style={{ borderColor: theme.accent, color: theme.accent }}>
          <Plus size={14} /> Add Policy
        </button>
        {custPolicies.length === 0 ? <p className="text-center text-sm py-4" style={{ color: theme.textMuted }}>No policies linked</p> : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {custPolicies.map(p => {
              const pColors = { Active: theme.success, Lapsed: theme.warning, Expired: theme.danger };
              const c = pColors[p.status] || theme.textMuted;
              const commAmt = Math.round(Number(p.premium) * Number(p.commissionPct) / 100);
              return (
                <div key={p.id} className="rounded-xl border p-4 hover:shadow-sm transition" style={{ borderColor: theme.border }}>
                  <div className="flex justify-between mb-2">
                    <div>
                      <p className="text-xs font-mono" style={{ color: theme.textMuted }}>{p.policyNo}</p>
                      <p className="font-semibold text-sm" style={{ color: theme.text }}>{p.plan}</p>
                      <p className="text-xs" style={{ color: theme.textMuted }}>{p.provider}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: c + '18', color: c }}>{p.status}</span>
                      <button onClick={() => setPolicyModal(p)} className="text-xs px-2 py-0.5 rounded-full" style={{ background: theme.accent + '18', color: theme.accent }}>Edit</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-xs">
                    <div><p style={{ color: theme.textMuted }}>Sum Assured</p><p className="font-semibold" style={{ color: theme.text }}>₹{(p.sumAssured / 100000).toFixed(1)}L</p></div>
                    <div><p style={{ color: theme.textMuted }}>Premium</p><p className="font-semibold" style={{ color: theme.text }}>₹{Number(p.premium).toLocaleString('en-IN')}</p></div>
                    <div><p style={{ color: theme.textMuted }}>Commission</p><p className="font-semibold" style={{ color: theme.accent }}>₹{commAmt.toLocaleString('en-IN')} ({p.commissionPct}%)</p></div>
                    <div><p style={{ color: theme.textMuted }}>Next Due</p><p style={{ color: theme.accent }}>{p.nextDueDate}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Section>

      <FamilySection customer={customer} theme={theme} />
      <DocumentsSection customer={customer} theme={theme} />
    </div>
  );
}

export default function CustomersPage() {
  const { customers, policies } = useData();
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  if (selectedId) return <CustomerDetail customerId={selectedId} onBack={() => setSelectedId(null)} />;

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search) ||
    c.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {modalOpen && <CustomerModal onClose={() => setModalOpen(false)} />}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'DM Serif Display, serif', color: theme.text }}>Customers</h1>
          <p className="text-sm" style={{ color: theme.textMuted }}>{customers.length} total</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium shadow-sm" style={{ background: theme.accent }}>
          <Plus size={16} /> Add Customer
        </button>
      </div>
      <div className="relative mb-5">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: theme.textMuted }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, phone or email..."
          className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none shadow-sm" style={{ background: theme.cardBg, border: `1px solid ${theme.border}`, color: theme.text }} />
      </div>
      <div className="grid grid-cols-1 gap-3">
        {filtered.map(c => {
          const custPolicies = policies.filter(p => (c.policies || []).includes(p.id));
          const active = custPolicies.filter(p => p.status === 'Active');
          const statusC = c.status === 'Active' ? theme.success : theme.textMuted;
          return (
            <div key={c.id} className="rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }} onClick={() => setSelectedId(c.id)}>
              <Avatar initials={c.avatar} theme={theme} size="md" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-semibold" style={{ color: theme.text }}>{c.name}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: statusC + '18', color: statusC }}>{c.status}</span>
                </div>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  <span className="text-xs flex items-center gap-1" style={{ color: theme.textMuted }}><Phone size={11} />{c.phone}</span>
                  <span className="text-xs flex items-center gap-1" style={{ color: theme.textMuted }}><Shield size={11} />{active.length} {active.length === 1 ? 'policy' : 'policies'}</span>
                  <span className="text-xs flex items-center gap-1" style={{ color: theme.textMuted }}><Users size={11} />{(c.family || []).length} family</span>
                  <span className="text-xs flex items-center gap-1" style={{ color: theme.textMuted }}><FileText size={11} />{(c.documents || []).length} docs</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-xs" style={{ color: theme.textMuted }}>Annual Premium</p>
                  <p className="text-sm font-semibold" style={{ color: theme.text }}>₹{active.reduce((s, p) => s + Number(p.premium), 0).toLocaleString('en-IN')}</p>
                </div>
                <ChevronRight size={16} style={{ color: theme.accent }} />
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && <div className="text-center py-16" style={{ color: theme.textMuted }}>No customers found</div>}
      </div>
    </div>
  );
}
