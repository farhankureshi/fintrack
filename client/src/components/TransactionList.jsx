import { Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/format.js';

export default function TransactionList({ transactions, loading, onDelete }) {
  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) onDelete(id);
  };

  if (loading) return <p className="py-8 text-center text-slate-500">Loading...</p>;
  if (transactions.length === 0) return <p className="py-8 text-center text-slate-500">No transactions found.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-xs uppercase text-slate-500 dark:text-slate-400">
          <tr>
            <th className="py-2 pr-3">Date</th>
            <th className="py-2 pr-3">Category</th>
            <th className="py-2 pr-3">Notes</th>
            <th className="py-2 pr-3 text-right">Amount</th>
            <th />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {transactions.map((t) => {
            const income = t.type === 'INCOME';
            return (
              <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="whitespace-nowrap py-3 pr-3">{formatDate(t.date)}</td>
                <td className="py-3 pr-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    income
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}>{t.category}</span>
                </td>
                <td className="max-w-[200px] truncate py-3 pr-3 text-slate-500">{t.notes}</td>
                <td className={`whitespace-nowrap py-3 pr-3 text-right font-semibold ${income ? 'text-emerald-600' : 'text-red-600'}`}>
                  {income ? '+' : '-'}{formatCurrency(t.amount)}
                </td>
                <td className="py-3 text-right">
                  <button onClick={() => handleDelete(t.id)} aria-label="Delete transaction"
                          className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
