export const CATEGORIES = {
  EXPENSE: ['Food', 'Rent', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Education', 'Other'],
  INCOME: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'],
};

export const ALL_CATEGORIES = [...new Set([...CATEGORIES.EXPENSE, ...CATEGORIES.INCOME])].sort();

export const CHART_COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#64748b'];
