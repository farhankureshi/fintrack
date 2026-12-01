import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Download, List, PiggyBank } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar.jsx';
import StatCard from '../components/StatCard.jsx';
import CategoryPieChart from '../components/CategoryPieChart.jsx';
import MonthlyBarChart from '../components/MonthlyBarChart.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import TransactionList from '../components/TransactionList.jsx';
import Filters from '../components/Filters.jsx';
import useTransactions from '../hooks/useTransactions.js';
import { useAuth } from '../context/AuthContext.jsx';
import { formatCurrency } from '../utils/format.js';

const EMPTY_FILTERS = { type: '', category: '', from: '', to: '' };

export default function Dashboard() {
  const { user } = useAuth();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const { transactions, summary, loading, addTransaction, removeTransaction } = useTransactions(filters);

  const exportCsv = () => {
    if (transactions.length === 0) return toast.error('Nothing to export');
    const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['Date', 'Type', 'Category', 'Amount', 'Notes'],
      ...transactions.map((t) => [t.date, t.type, t.category, t.amount, t.notes])];
    const csv = rows.map((r) => r.map(cell).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'transactions.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        <div>
          <h1 className="text-2xl font-bold">Hello, {user.name} 👋</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Here is your financial overview.</p>
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          <StatCard title="Total Income" value={formatCurrency(summary.totalIncome)} icon={ArrowDownLeft} tone="green" />
          <StatCard title="Total Expense" value={formatCurrency(summary.totalExpense)} icon={ArrowUpRight} tone="red" />
          <StatCard title="Balance" value={formatCurrency(summary.balance)} icon={PiggyBank} tone="indigo" />
        </section>

        <section className="grid gap-4 lg:grid-cols-5">
          <div className="lg:col-span-2"><CategoryPieChart expenseByCategory={summary.expenseByCategory} /></div>
          <div className="lg:col-span-3"><MonthlyBarChart monthly={summary.monthly} /></div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <TransactionForm onAdd={addTransaction} />
          <div className="card lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-semibold"><List className="h-4 w-4" /> Transactions</h3>
              <button className="btn-ghost" onClick={exportCsv}><Download className="h-4 w-4" /> Export CSV</button>
            </div>
            <Filters filters={filters} onChange={setFilters} onReset={() => setFilters(EMPTY_FILTERS)} />
            <TransactionList transactions={transactions} loading={loading} onDelete={removeTransaction} />
          </div>
        </section>
      </main>
    </div>
  );
}
