import React from 'react';
import { Search, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../api';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import PatientCard from '../components/PatientCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import Toast from '../components/Toast';

const PatientListPage = ({ dark, setDark, onLogout }) => {
  const [patients, setPatients] = React.useState([]);
  const [search, setSearch] = React.useState('');
  const [loading, setLoading] = React.useState(true);
  const [slowLoad, setSlowLoad] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  const fetchPatients = async () => {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await API.get('/patients?limit=100&offset=0');
        setPatients((Array.isArray(res.data) ? res.data : (res.data?.items || res.data?.items || res.data?.entries || res.data?.results || [])) || []);
        setLoading(false);
        return;
      } catch (err) {
        setSlowLoad(true);
        if (attempt < 3) await new Promise(r => setTimeout(r, 15000));
      }
    }
    setToast({ msg: 'Failed to load patients.', type: 'error' });
    setLoading(false);
  };

  React.useEffect(() => { fetchPatients(); }, []);

  const filtered = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar />
      <main className="ml-56 flex-1 p-6 overflow-auto">
        <Header dark={dark} setDark={setDark} onLogout={onLogout} />
        <div className="animate-fade-in-up">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Patients</h2>
            <Link to="/patients/create" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-blue-500 text-white font-bold shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] active:translate-x-0.5 active:translate-y-0.5 transition-all duration-100">
              <Plus size={16} /> Add Patient
            </Link>
          </div>
          <div className="mb-4">
            <div className="flex items-center gap-2 w-full max-w-sm">
              <Search size={18} className="text-slate-500" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search patients" className="flex-1 p-2 border border-slate-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" />
            </div>
          </div>
          {loading ? (
            <LoadingSkeleton rows={5} height="h-12" />
          ) : filtered.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">No results found.</p>
          ) : (
            <div className="grid gap-4">
              {filtered.map((patient, idx) => (
                <PatientCard key={patient.patient_id} patient={patient} index={idx} />
              ))}
            </div>
          )}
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
export default PatientListPage;
