import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';

const parseError = err => {
  if (!err.response) return null;
  const detail = err.response?.data?.detail;
  if (!detail) return 'Something went wrong. Please try again.';
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) return detail.map(d => d.msg).join(', ');
  return 'Something went wrong. Please try again.';
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

const RegisterPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [toast, setToast] = React.useState(null);

  const handleSubmit = async e => {
    e.preventDefault();
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    setLoading(true);
    setError('');
    try {
      await API.post('/auth/register', { email, password });
      const loginRes = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', loginRes.data.access_token);
      localStorage.setItem('display_name', loginRes.data.display_name || '');
      localStorage.setItem('user_id', String(loginRes.data.user_id || ''));
      localStorage.setItem('user_email', loginRes.data.email || '');
      navigate('/dashboard');
    } catch (err) {
      setError(parseError(err));
    } finally {
      setLoading(false);
    }
  };

  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="animate-float-slow absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-500 to-cyan-500 opacity-20 dark:opacity-10 blur-3xl" />
        <div className="animate-float-slower absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-blue-500 to-cyan-500 opacity-10 dark:opacity-[0.07] blur-3xl" />
      </div>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-blue-500 mx-auto mb-3 flex items-center justify-center shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0]">
            <span className="text-white font-bold text-xl">H</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create account</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Start managing patients today</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-md border-2 border-slate-900 dark:border-slate-100 p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" placeholder="you@example.com" required />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" placeholder="••••••••" required />
            <p className="text-xs text-slate-400">Must be at least 8 characters</p>
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-blue-500 text-white font-bold shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all duration-100">
            Sign Up
          </button>
        </form>
        <p className="text-center text-sm text-slate-500 mt-4">
          Already have an account? <Link to="/login" className="font-medium underline bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">Sign in</Link>
        </p>
      </div>
      {toast && (
        <div className={`animate-scale-in fixed bottom-4 right-4 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white ${toastColorClass}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
};
export default RegisterPage;
