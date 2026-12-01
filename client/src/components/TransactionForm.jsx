import { useState } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../utils/constants.js';
import { todayIso } from '../utils/format.js';

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState('EXPENSE');
  const [category, setCategory] = useState(CATEGORIES.EXPENSE[0]);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayIso());
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const changeType = (newType) => {
    setType(newType);
    setCategory(CATEGORIES[newType][0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const value = parseFloat(amount);
    if (!value || value <= 0) return toast.error('Enter an amount greater than 0');
    if (!date) return toast.error('Pick a date');

    setSaving(true);
    const ok = await onAdd({ type, category, amount: value, date, notes });
    setSaving(false);
    if (ok) {
      setAmount('');
      setNotes('');
    }
  };

  const typeButton = (value, label, activeClass) => (
    <button
      type="button"
      onClick={() => changeType(value)}
      className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
        type === value ? activeClass : 'text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700'
      }`}
    >
      {label}
    </button>
  );

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h3 className="flex items-center gap-2 font-semibold"><Plus className="h-4 w-4" /> Add transaction</h3>

      <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
        {typeButton('EXPENSE', 'Expense', 'bg-red-500 text-white shadow')}
        {typeButton('INCOME', 'Income', 'bg-emerald-500 text-white shadow')}
      </div>

      <label className="block text-sm font-medium">
        Category
        <select className="input mt-1" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES[type].map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>

      <label className="block text-sm font-medium">
        Amount (₹)
        <input className="input mt-1" type="number" min="0.01" step="0.01" value={amount}
               onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
      </label>

      <label className="block text-sm font-medium">
        Date
        <input className="input mt-1" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>

      <label className="block text-sm font-medium">
        Notes
        <input className="input mt-1" type="text" maxLength={200} value={notes}
               onChange={(e) => setNotes(e.target.value)} placeholder="Optional" />
      </label>

      <button className="btn-primary w-full" disabled={saving}>
        {saving ? 'Saving...' : 'Add transaction'}
      </button>
    </form>
  );
}
