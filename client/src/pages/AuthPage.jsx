import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import { getErrorMessage } from '../api/axios.js';

/** One page used for both /login and /register. */
export default function AuthPage({ mode }) {
  const isLogin = mode === 'login';
  const { login, register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isLogin && !form.name.trim()) return toast.error('Name is required');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return toast.error('Enter a valid email');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');

    setLoading(true);
    try {
      if (isLogin) await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      toast.success(isLogin ? 'Welcome back!' : 'Account created. Welcome!');
    } catch (error) {
      toast.error(getErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5 rounded-3xl bg-white p-8 shadow-2xl dark:bg-slate-900">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
            <Wallet className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold">FinTrack</h1>
          <p className="text-sm text-slate-500">{isLogin ? 'Log in to your account' : 'Create your account'}</p>
        </div>

        {!isLogin && (
          <label className="block text-sm font-medium">
            Full name
            <input className="input mt-1" value={form.name} onChange={update('name')} autoComplete="name" />
          </label>
        )}
        <label className="block text-sm font-medium">
          Email
          <input className="input mt-1" type="email" value={form.email} onChange={update('email')} autoComplete="email" />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input className="input mt-1" type="password" value={form.password} onChange={update('password')}
                 autoComplete={isLogin ? 'current-password' : 'new-password'} />
        </label>

        <button className="btn-primary w-full" disabled={loading}>
          {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create account'}
        </button>

        <p className="text-center text-sm text-slate-500">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <Link className="font-semibold text-indigo-600 hover:underline" to={isLogin ? '/register' : '/login'}>
            {isLogin ? 'Register' : 'Login'}
          </Link>
        </p>
      </form>
    </div>
  );
}
