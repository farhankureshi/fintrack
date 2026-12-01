import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatCurrency, formatMonth } from '../utils/format.js';

export default function MonthlyBarChart({ monthly }) {
  const data = monthly.map((m) => ({ ...m, label: formatMonth(m.month) }));

  return (
    <div className="card h-full">
      <h3 className="mb-2 font-semibold">Monthly trends</h3>
      {data.length === 0 ? (
        <p className="py-20 text-center text-slate-500">No transactions to show yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Legend />
            <Bar dataKey="income" name="Income" fill="#10b981" radius={[6, 6, 0, 0]} />
            <Bar dataKey="expense" name="Expense" fill="#ef4444" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
