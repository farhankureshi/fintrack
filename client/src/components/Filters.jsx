import { ALL_CATEGORIES } from '../utils/constants.js';

export default function Filters({ filters, onChange, onReset }) {
  const update = (field) => (event) => onChange({ ...filters, [field]: event.target.value });

  return (
    <div className="mb-4 grid grid-cols-2 gap-2 md:grid-cols-5">
      <select className="input" value={filters.type} onChange={update('type')}>
        <option value="">All types</option>
        <option value="INCOME">Income</option>
        <option value="EXPENSE">Expense</option>
      </select>
      <select className="input" value={filters.category} onChange={update('category')}>
        <option value="">All categories</option>
        {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input className="input" type="date" value={filters.from} onChange={update('from')} title="From" />
      <input className="input" type="date" value={filters.to} onChange={update('to')} title="To" />
      <button className="btn-ghost" onClick={onReset}>Reset</button>
    </div>
  );
}
