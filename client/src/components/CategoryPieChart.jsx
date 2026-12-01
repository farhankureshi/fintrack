import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { CHART_COLORS } from '../utils/constants.js';
import { formatCurrency } from '../utils/format.js';

export default function CategoryPieChart({ expenseByCategory }) {
  const data = Object.entries(expenseByCategory).map(([name, value]) => ({ name, value }));

  return (
    <div className="card h-full">
      <h3 className="mb-2 font-semibold">Spending by category</h3>
      {data.length === 0 ? (
        <p className="py-20 text-center text-slate-500">No expenses to show yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={90} stroke="none">
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
