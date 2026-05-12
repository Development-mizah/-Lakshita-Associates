import { useState } from 'react';
import Modal from './Modal';
import { Input, Select, FormGrid, FormActions } from './FormFields';
import { useData } from '../../store/DataContext';

const emptyCustomer = { name: '', phone: '', email: '', dob: '', address: '', occupation: '', status: 'Active', joinedDate: new Date().toISOString().split('T')[0] };

export default function CustomerModal({ customer, onClose }) {
  const { dispatch } = useData();
  const isEdit = !!customer;
  const [form, setForm] = useState(isEdit ? customer : emptyCustomer);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const save = () => {
    if (!form.name.trim()) return alert('Name is required');
    dispatch({ type: isEdit ? 'UPDATE_CUSTOMER' : 'ADD_CUSTOMER', payload: form });
    onClose();
  };

  const del = () => {
    if (confirm(`Delete ${form.name}? This will also delete their policies.`)) {
      dispatch({ type: 'DELETE_CUSTOMER', payload: form.id });
      onClose();
    }
  };

  return (
    <Modal title={isEdit ? 'Edit Customer' : 'Add Customer'} onClose={onClose}>
      <FormGrid>
        <Input label="Full Name *" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Rajesh Kumar" />
        <Input label="Phone" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98451 23456" />
        <Input label="Email" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="rajesh@gmail.com" />
        <Input label="Date of Birth" type="date" value={form.dob} onChange={e => set('dob', e.target.value)} />
        <Input label="Occupation" value={form.occupation} onChange={e => set('occupation', e.target.value)} placeholder="Business Owner" />
        <Input label="Joined Date" type="date" value={form.joinedDate} onChange={e => set('joinedDate', e.target.value)} />
        <Select label="Status" value={form.status} onChange={e => set('status', e.target.value)} options={['Active', 'Inactive']} />
      </FormGrid>
      <div className="mt-4">
        <Input label="Address" value={form.address} onChange={e => set('address', e.target.value)} placeholder="42, Nehru Street, Tiruppur, TN 641601" />
      </div>
      <FormActions onClose={onClose} onSave={save} saveLabel={isEdit ? 'Update' : 'Add Customer'} onDelete={isEdit ? del : null} />
    </Modal>
  );
}
