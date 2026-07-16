import React from 'react';
import { Activity } from 'lucide-react';
import API from '../api';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import LoadingSkeleton from '../components/LoadingSkeleton';
import Toast from '../components/Toast';

const AdmissionsPage = ({ dark, setDark, onLogout }) => {
  const [admissions, setAdmissions] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [slowLoad, setSlowLoad] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [page, setPage] = React.useState(0);
  const limit = 20;

  const fetchData = async () => {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await API.get(`/admissions?limit=${limit}&offset=${page * limit}`);
        const data = Array.isArray(res.data)
          ? res.data
          : res.data?.items || res.data?.entries || res.data?.results || [];
        setAdmissions(data);
        setLoading(false);
        return;
      } catch (err) {
        setSlowLoad(true);
        if (attempt < 3) await new Promise(r => setTimeout(r, 15000));
      }
    }
    setToast({ msg: 'Failed to load admissions.', type: 'error' });
    setLoading(false);
  };

  React.useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  const today = new Date().toLocaleDateString();
  const displayName = localStorage.getItem('display_name') || 'User';

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar />
      <main className="ml-56 flex-1 p-6 overflow-auto">
        <Header dark={dark} setDark={setDark} onLogout={onLogout} />
        <div className="animate-fade-in-up">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Admissions</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{today}</p>
          </div>
          {loading ? (
            <LoadingSkeleton rows={10} height="h-12" />
          ) : admissions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center gap-2">
              <Activity size={32} className="text-slate-300 dark:text-slate-600" />
              <p className="text-slate-500 dark:text-slate-400">No admissions found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200">Patient</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200">Bed</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200">Admit Date</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200">Discharge Date</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-slate-900">
                  {admissions.map((adm) => (
                    <tr key={adm.id} className="border-b border-slate-200 dark:border-slate-700">
                      <td className="px-4 py-2 text-sm text-slate-800 dark:text-slate-200">{adm.patient_name ?? 'N/A'}</td>
                      <td className="px-4 py-2 text-sm text-slate-800 dark:text-slate-200">{adm.bed_number ?? 'N/A'}</td>
                      <td className="px-4 py-2 text-sm text-slate-800 dark:text-slate-200">{adm.admit_date ? new Date(adm.admit_date).toLocaleDateString() : 'N/A'}</td>
                      <td className="px-4 py-2 text-sm text-slate-800 dark:text-slate-200">{adm.discharge_date ? new Date(adm.discharge_date).toLocaleDateString() : '-'}</td>
                      <td className="px-4 py-2 text-sm text-slate-800 dark:text-slate-200">{adm.status ?? 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {/* Pagination Controls */}
          <div className="flex justify-between mt-4">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 0))}
              disabled={page === 0}
              className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded"
            >
              Next
            </button>
          </div>
        </div>
        {toast && (
          <div className={`fixed bottom-4 right-4 ${toastColorClass} text-white px-4 py-2 rounded shadow`}>{toast.msg}</div>
        )}
      </main>
    </div>
  );
};

export default AdmissionsPage;
