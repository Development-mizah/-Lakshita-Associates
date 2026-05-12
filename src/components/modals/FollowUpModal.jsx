import { useState } from 'react';
import Modal from './Modal';
import { Input, Select, Textarea, FormGrid, FormActions } from './FormFields';
import { useData } from '../../store/DataContext';

const empty = { customerName: '', type: 'Premium Reminder', date: '', time: '10:00 AM', priority: 'Medium', status: 'Pending', notes: '', linkedPolicy: '' };
const types = ['Premium Reminder', 'Policy Renewal', 'Lead Follow-up', 'Document Collection', 'Proposal Follow-up', 'Claim Assistance', 'General'];
const priorities = ['High', 'Medium', 'Low'];
const statuses = ['Pending', 'Due Today', 'Overdue', 'Completed'];

export default function FollowUpModal({ followUp, onClose }) {
  const { dispatch, customers } = useData();
  const isEdit = !!followUp;
  const [form, setForm] = useState(isEdit ? followUp : empty);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const save = () => {
    if (!form.customerName.trim()) return alert('Customer name is required');
    if (!form.date) return alert('Date is required');
    dispatch({ type: isEdit ? 'UPDATE_FOLLOWUP' : 'ADD_FOLLOWUP', payload: form });
    onClose();
  };

  const del = () => {
    if (confirm('Delete this follow-up?')) {
      dispatch({ type: 'DELETE_FOLLOWUP', payload: form.id });
      onClose();
    }
  };

  return (
    <Modal title={isEdit ? 'Edit Follow-up' : 'Schedule Follow-up'} onClose={onClose}>
      <FormGrid>
        <Select label="Customer" value={form.customerName} onChange={e => set('customerName', e.target.value)}
          options={[{ value: '', label: '-- Select or type --' }, ...customers.map(c => ({ value: c.name, label: c.name }))]} />
        <Select label="Type" value={form.type} onChange={e => set('type', e.target.value)} options={types} />
        <Input label="Date *" type="date" value={form.date} onChange={e => set('date', e.target.value)} />
        <Input label="Time" value={form.time} onChange={e => set('time', e.target.value)} placeholder="10:00 AM" />
        <Select label="Priority" value={form.priority} onChange={e => set('priority', e.target.value)} options={priorities} />
        <Select label="Status" value={form.status} onChange={e => set('status', e.target.value)} options={statuses} />
        <Input label="Linked Policy No." value={form.linkedPolicy} onChange={e => set('linkedPolicy', e.target.value)} placeholder="LIC-2021-00123 (optional)" />
      </FormGrid>
      <div className="mt-4">
        <Textarea label="Notes" value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Add notes..." />
      </div>
      <FormActions onClose={onClose} onSave={save} saveLabel={isEdit ? 'Update' : 'Schedule'} onDelete={isEdit ? del : null} />
    </Modal>
  );
}
