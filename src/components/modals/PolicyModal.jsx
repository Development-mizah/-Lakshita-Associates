import { useState } from 'react';
import Modal from './Modal';
import { Input, Select, FormGrid, FormActions } from './FormFields';
import { useData } from '../../store/DataContext';

const emptyPolicy = { policyNo: '', customerId: '', type: 'Life Insurance', plan: '', provider: '', sumAssured: '', premium: '', premiumFrequency: 'Yearly', startDate: '', endDate: '', renewalDate: '', status: 'Active', nominees: '', commissionPct: '', };

const policyTypes = ['Life Insurance', 'Term Insurance', 'Health Insurance', 'Endowment', 'ULIP', 'Child Plan', 'Motor Insurance', 'Home Insurance', 'Travel Insurance'];
const frequencies = ['Yearly', 'Half-Yearly', 'Quarterly', 'Monthly'];
const statuses = ['Active', 'Lapsed', 'Expired'];
const providers = ['LIC of India', 'HDFC ERGO', 'SBI Life', 'ICICI Prudential', 'Max Bupa', 'Bajaj Allianz', 'Tata AIA', 'Aditya Birla', 'Other'];

export default function PolicyModal({ policy, onClose, preCustomerId }) {
  const { dispatch, customers } = useData();
  const isEdit = !!policy;
  const [form, setForm] = useState(isEdit ? { ...policy, commissionPct: policy.commissionPct ?? '', sumAssured: policy.sumAssured ?? '', premium: policy.premium ?? '' } : { ...emptyPolicy, customerId: preCustomerId || '' });
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const save = () => {
    if (!form.policyNo.trim()) return alert('Policy number is required');
    if (!form.customerId) return alert('Please select a customer');
    dispatch({ type: isEdit ? 'UPDATE_POLICY' : 'ADD_POLICY', payload: { ...form, customerId: Number(form.customerId) } });
    onClose();
  };

  const del = () => {
    if (confirm(`Delete policy ${form.policyNo}?`)) {
      dispatch({ type: 'DELETE_POLICY', payload: form.id });
      onClose();
    }
  };

  return (
    <Modal title={isEdit ? 'Edit Policy' : 'Add Policy'} onClose={onClose} size="lg">
      <FormGrid>
        <Input label="Policy Number *" value={form.policyNo} onChange={e => set('policyNo', e.target.value)} placeholder="LIC-2024-00001" />
        <Select label="Customer *" value={form.customerId} onChange={e => set('customerId', e.target.value)}
          options={[{ value: '', label: '-- Select Customer --' }, ...customers.map(c => ({ value: c.id, label: c.name }))]} />
        <Select label="Policy Type" value={form.type} onChange={e => set('type', e.target.value)} options={policyTypes} />
        <Input label="Plan Name" value={form.plan} onChange={e => set('plan', e.target.value)} placeholder="Jeevan Anand" />
        <Select label="Provider" value={form.provider} onChange={e => set('provider', e.target.value)} options={['', ...providers]} />
        <Input label="Sum Assured (₹)" type="number" value={form.sumAssured} onChange={e => set('sumAssured', e.target.value)} placeholder="2500000" />
        <Input label="Premium (₹)" type="number" value={form.premium} onChange={e => set('premium', e.target.value)} placeholder="18500" />
        <Select label="Frequency" value={form.premiumFrequency} onChange={e => set('premiumFrequency', e.target.value)} options={frequencies} />
        <Input label="Start Date" type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} />
        <Input label="End Date" type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} />
        <Input label="Renewal Date" type="date" value={form.renewalDate} onChange={e => set('renewalDate', e.target.value)} />
        <Input label="Next Due Date" type="date" value={form.nextDueDate} onChange={e => set('nextDueDate', e.target.value)} />
        <Input label="Commission %" type="number" value={form.commissionPct} onChange={e => set('commissionPct', e.target.value)} placeholder="35" />
        <Select label="Status" value={form.status} onChange={e => set('status', e.target.value)} options={statuses} />
        <Input label="Nominees" value={form.nominees} onChange={e => set('nominees', e.target.value)} placeholder="Sunita Kumar (Wife)" className="col-span-2" />
      </FormGrid>
      <FormActions onClose={onClose} onSave={save} saveLabel={isEdit ? 'Update' : 'Add Policy'} onDelete={isEdit ? del : null} />
    </Modal>
  );
}
