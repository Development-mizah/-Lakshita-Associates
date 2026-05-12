import { useState } from 'react';
import Modal from './Modal';
import { Input, Select, Textarea, FormGrid, FormActions } from './FormFields';
import { useData } from '../../store/DataContext';

const empty = { name: '', phone: '', email: '', source: 'Referral', interest: 'Life Insurance', status: 'New', assignedTo: '', notes: '' };
const sources = ['Referral', 'Walk-in', 'Social Media', 'Website', 'Cold Call', 'Advertisement'];
const interests = ['Life Insurance', 'Term Insurance', 'Health Insurance', 'ULIP', 'Endowment', 'Child Plan', 'Motor Insurance'];
const statuses = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Lost'];

export default function LeadModal({ lead, onClose }) {
  const { dispatch } = useData();
  const isEdit = !!lead;
  const [form, setForm] = useState(isEdit ? lead : empty);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const save = () => {
    if (!form.name.trim()) return alert('Name is required');
    dispatch({ type: isEdit ? 'UPDATE_LEAD' : 'ADD_LEAD', payload: form });
    onClose();
  };

  const del = () => {
    if (confirm(`Delete lead ${form.name}?`)) {
      dispatch({ type: 'DELETE_LEAD', payload: form.id });
      onClose();
    }
  };

  return (
    <Modal title={isEdit ? 'Edit Lead' : 'Add Lead'} onClose={onClose}>
      <FormGrid>
        <Input label="Full Name *" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Karthik Rajan" />
        <Input label="Phone" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 93456 78901" />
        <Input label="Email" type="email" value={form.email} onChange={e => set('email', e.target.value)} />
        <Select label="Source" value={form.source} onChange={e => set('source', e.target.value)} options={sources} />
        <Select label="Interest" value={form.interest} onChange={e => set('interest', e.target.value)} options={interests} />
        <Select label="Status" value={form.status} onChange={e => set('status', e.target.value)} options={statuses} />
        <Input label="Assigned To" value={form.assignedTo} onChange={e => set('assignedTo', e.target.value)} placeholder="Agent Preethi" />
      </FormGrid>
      <div className="mt-4">
        <Textarea label="Notes" value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Add notes about this lead..." />
      </div>
      <FormActions onClose={onClose} onSave={save} saveLabel={isEdit ? 'Update' : 'Add Lead'} onDelete={isEdit ? del : null} />
    </Modal>
  );
}
