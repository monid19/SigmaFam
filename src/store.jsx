import React, { createContext, useContext, useState } from 'react';

const KEY = 'sigmafam-data-v1';
const Store = createContext(null);
const empty = { profile: null, members: [], memories: [], answers: [], goals: [] };

function readData() {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY));
    if (!stored || typeof stored !== 'object') return empty;
    return { ...empty, ...stored, members: Array.isArray(stored.members) ? stored.members : [], memories: Array.isArray(stored.memories) ? stored.memories : [], answers: Array.isArray(stored.answers) ? stored.answers : [], goals: Array.isArray(stored.goals) ? stored.goals : [] };
  } catch { return empty; }
}

export function StoreProvider({ children }) {
  const [data, setData] = useState(readData);
  const [error, setError] = useState('');
  function update(change) {
    const next = typeof change === 'function' ? change(data) : change;
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setData(next);
      setError('');
      return true;
    } catch {
      setError('Your changes could not be saved in this browser. Try a smaller photo or free up storage.');
      return false;
    }
  }
  return <Store.Provider value={{ data, update, error, clearError: () => setError('') }}>{children}</Store.Provider>;
}
export function useStore() { return useContext(Store); }
export const makeId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const today = () => { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; };
export function formatDate(value) {
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}
