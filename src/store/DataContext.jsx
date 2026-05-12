import { createContext, useContext, useReducer } from 'react';
import { customers as initCustomers, policies as initPolicies, leads as initLeads, followUps as initFollowUps } from '../data/mockData';

const DataContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    // CUSTOMERS
    case 'ADD_CUSTOMER':
      return { ...state, customers: [...state.customers, { ...action.payload, id: Date.now(), policies: [], family: [], documents: [], avatar: action.payload.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() }] };
    case 'UPDATE_CUSTOMER':
      return { ...state, customers: state.customers.map(c => c.id === action.payload.id ? { ...c, ...action.payload } : c) };
    case 'DELETE_CUSTOMER':
      return { ...state, customers: state.customers.filter(c => c.id !== action.payload), policies: state.policies.filter(p => p.customerId !== action.payload) };

    // POLICIES
    case 'ADD_POLICY': {
      const p = { ...action.payload, id: Date.now(), commissionPct: Number(action.payload.commissionPct) || 0, premium: Number(action.payload.premium), sumAssured: Number(action.payload.sumAssured) };
      const updatedCustomers = state.customers.map(c => c.id === p.customerId ? { ...c, policies: [...(c.policies || []), p.id] } : c);
      return { ...state, policies: [...state.policies, p], customers: updatedCustomers };
    }
    case 'UPDATE_POLICY':
      return { ...state, policies: state.policies.map(p => p.id === action.payload.id ? { ...p, ...action.payload, commissionPct: Number(action.payload.commissionPct), premium: Number(action.payload.premium), sumAssured: Number(action.payload.sumAssured) } : p) };
    case 'DELETE_POLICY': {
      const updatedCustomers = state.customers.map(c => ({ ...c, policies: (c.policies || []).filter(pid => pid !== action.payload) }));
      return { ...state, policies: state.policies.filter(p => p.id !== action.payload), customers: updatedCustomers };
    }

    // LEADS
    case 'ADD_LEAD':
      return { ...state, leads: [...state.leads, { ...action.payload, id: Date.now(), createdDate: new Date().toISOString().split('T')[0] }] };
    case 'UPDATE_LEAD':
      return { ...state, leads: state.leads.map(l => l.id === action.payload.id ? { ...l, ...action.payload } : l) };
    case 'DELETE_LEAD':
      return { ...state, leads: state.leads.filter(l => l.id !== action.payload) };

    // FOLLOW UPS
    case 'ADD_FOLLOWUP':
      return { ...state, followUps: [...state.followUps, { ...action.payload, id: Date.now() }] };
    case 'UPDATE_FOLLOWUP':
      return { ...state, followUps: state.followUps.map(f => f.id === action.payload.id ? { ...f, ...action.payload } : f) };
    case 'DELETE_FOLLOWUP':
      return { ...state, followUps: state.followUps.filter(f => f.id !== action.payload) };

    // FAMILY
    case 'ADD_FAMILY':
      return { ...state, customers: state.customers.map(c => c.id === action.customerId ? { ...c, family: [...(c.family || []), { ...action.payload, id: Date.now() }] } : c) };
    case 'DELETE_FAMILY':
      return { ...state, customers: state.customers.map(c => c.id === action.customerId ? { ...c, family: c.family.filter(m => m.id !== action.memberId) } : c) };

    default: return state;
  }
}

export function DataProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { customers: initCustomers, policies: initPolicies, leads: initLeads, followUps: initFollowUps });
  return <DataContext.Provider value={{ ...state, dispatch }}>{children}</DataContext.Provider>;
}

export function useData() { return useContext(DataContext); }
