/** Reusable summary card (Income / Expense / Balance). */
export default function StatCard({ title, value, icon: Icon, tone }) {
  const tones = {
    green: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400',
    red: 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400',
    indigo: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400',
  };

  return (
    <div className="card flex items-center gap-4 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${tones[tone]}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
