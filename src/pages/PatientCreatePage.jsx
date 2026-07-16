import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Toast from '../components/Toast';

const PatientCreatePage = ({ dark, setDark, onLogout }) => {
  const navigate = useNavigate();
  const [name, setName] = React.useState('');
  const [dob, setDob] = React.useState('');
  const [gender, setGender] = React.useState('');
  const [contact, setContact] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!name || !dob || !gender || !contact) return;
    setLoading(true);
    try {
      await API.post('/patients', { name, dob, gender, contact });
      setToast({ msg: 'Patient created successfully', type: 'success' });
      setTimeout(() => navigate('/patients'), 1500);
    } catch (err) {
      setToast({ msg: err.response?.data?.detail || 'Error creating patient', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar />
      <main className="ml-56 flex-1 p-6 overflow-auto">
        <Header dark={dark} setDark={setDark} onLogout={onLogout} />
        <div className="animate-fade-in-up max-w-lg mx-auto">
          <div className="flex items-center mb-4">
            <button onClick={() => navigate(-1)} className="p-2 rounded-md border-2 border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-800 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-900 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Add Patient</h2>
          </div>
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-md border-2 border-slate-900 dark:border-slate-100 p-6 space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. John Doe" className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" required />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Date of Birth</label>
              <input type="date" value={dob} onChange={e => setDob(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" required />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Gender</label>
              <select value={gender} onChange={e => setGender(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" required>
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Contact</label>
              <input type="text" value={contact} onChange={e => setContact(e.target.value)} placeholder="e.g. +1 555 1234" className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" required />
            </div>
            {loading && <p className="text-slate-500 dark:text-slate-400">Submitting...</p>}
            <div className="flex space-x-2">
              <button type="submit" disabled={loading} className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-blue-500 text-white font-bold shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all duration-100">
                Save
              </button>
              <Link to="/patients" className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-2 border-slate-900 dark:border-slate-100 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] transition-all duration-100">
                Cancel
              </Link>
            </div>
          </form>
        </div>
        {toast && (
          <div className={`animate-scale-in fixed bottom-4 right-4 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white ${toastColorClass}`}>
            {toast.msg}
          </div>
        )}
      </main>
    </div>
  );
};
export default PatientCreatePage;
