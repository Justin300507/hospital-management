import React from 'react';
import { Bed, AlertTriangle } from 'lucide-react';
import API from '../api';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import LoadingSkeleton from '../components/LoadingSkeleton';
import Toast from '../components/Toast';

const BedsPage = ({ dark, setDark, onLogout }) => {
  const [beds, setBeds] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [slowLoad, setSlowLoad] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  const fetchData = async () => {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await API.get('/beds');
        const data = Array.isArray(res.data)
          ? res.data
          : (res.data?.items || res.data?.entries || res.data?.results || []);
        setBeds(data);
        setLoading(false);
        return;
      } catch (err) {
        setSlowLoad(true);
        if (attempt < 3) await new Promise(r => setTimeout(r, 15000));
      }
    }
    setToast({ msg: 'Failed to load beds data.', type: 'error' });
    setLoading(false);
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';
  const displayName = localStorage.getItem('display_name') || 'User';

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar />
      <main className="ml-56 flex-1 p-6 overflow-auto">
        <Header dark={dark} setDark={setDark} onLogout={onLogout} />
        <div className="animate-fade-in-up">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Bed Management</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{new Date().toLocaleDateString()}</p>
          </div>
          {toast && (
            <div className={`fixed bottom-4 right-4 ${toastColorClass} text-white px-4 py-2 rounded shadow`}>
              {toast.msg}
            </div>
          )}
          {loading ? (
            <LoadingSkeleton rows={6} height="h-12" />
          ) : (
            <section className="bg-white dark:bg-slate-800 rounded-md border-2 border-slate-900 dark:border-slate-100 p-5 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0]">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center">
                <Bed size={20} className="mr-2 text-slate-600 dark:text-slate-300" />
                Beds List
              </h3>
              {beds.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center gap-2 py-10">
                  <AlertTriangle size={28} className="text-slate-300 dark:text-slate-600" />
                  <p className="text-sm text-slate-400 dark:text-slate-500">No beds data available.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-700">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium text-slate-700 dark:text-slate-200">ID</th>
                        <th className="px-4 py-2 text-left font-medium text-slate-700 dark:text-slate-200">Name</th>
                        <th className="px-4 py-2 text-left font-medium text-slate-700 dark:text-slate-200">Status</th>
                        <th className="px-4 py-2 text-left font-medium text-slate-700 dark:text-slate-200">Location</th>
                      </tr>
                    </thead>
                    <tbody>
                      {beds.map((bed) => (
                        <tr key={bed.id} className="border-b border-slate-200 dark:border-slate-600">
                          <td className="px-4 py-2 text-slate-800 dark:text-slate-100">{bed.id}</td>
                          <td className="px-4 py-2 text-slate-800 dark:text-slate-100">{bed.name ?? '--'}</td>
                          <td className="px-4 py-2 text-slate-800 dark:text-slate-100">{bed.status ?? '--'}</td>
                          <td className="px-4 py-2 text-slate-800 dark:text-slate-100">{bed.location ?? '--'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default BedsPage;
