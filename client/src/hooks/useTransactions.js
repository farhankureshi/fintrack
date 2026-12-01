import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../api/axios.js';

const EMPTY_SUMMARY = { totalIncome: 0, totalExpense: 0, balance: 0, expenseByCategory: {}, monthly: [] };

/** Loads transactions + summary for the given filters and exposes add / remove actions. */
export default function useTransactions(filters) {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
    try {
      const [list, stats] = await Promise.all([
        api.get('/transactions', { params }),
        api.get('/transactions/summary', { params }),
      ]);
      setTransactions(list.data);
      setSummary(stats.data);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    load();
  }, [load]);

  const addTransaction = async (payload) => {
    try {
      await api.post('/transactions', payload);
      toast.success('Transaction added');
      await load();
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error));
      return false;
    }
  };

  // Optimistic update: remove the row immediately, then sync with the server.
  const removeTransaction = async (id) => {
    setTransactions((current) => current.filter((t) => t.id !== id));
    try {
      await api.delete(`/transactions/${id}`);
      toast.success('Transaction deleted');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
    load();
  };

  return { transactions, summary, loading, addTransaction, removeTransaction };
}
