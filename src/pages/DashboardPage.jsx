import React from 'react';
import { LayoutDashboard, Users, Bed, Calendar, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import API from '../api';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import Toast from '../components/Toast';

const DashboardPage = ({ dark, setDark, onLogout }) => {
  const [stats, setStats] = React.useState(null);
  const [chartData, setChartData] = React.useState([]);
  const [recent, setRecent] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [slowLoad, setSlowLoad] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  const fetchData = async () => {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const [statsRes, chartRes, recentRes] = await Promise.all([
          API.get('/stats/summary'),
          API.get('/admissions?limit=10&offset=0'),
          API.get('/admissions?limit=5&offset=0')
        ]);
        setStats(statsRes.data);
        setChartData((Array.isArray(chartRes.data) ? chartRes.data : (chartRes.data?.items || chartRes.data?.entries || chartRes.data?.results || [])) || []);
        setRecent((Array.isArray(recentRes.data) ? recentRes.data : (recentRes.data?.items || recentRes.data?.entries || recentRes.data?.results || [])) || []);
        setLoading(false);
        return;
      } catch (err) {
        setSlowLoad(true);
        if (attempt < 3) await new Promise(r => setTimeout(r, 15000));
      }
    }
    setToast({ msg: 'Failed to load dashboard data.', type: 'error' });
    setLoading(false);
  };

  React.useEffect(() => { fetchData(); }, []);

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
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome, {displayName}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{today}</p>
          </div>
          {loading ? (
            <LoadingSkeleton rows={4} height="h-24" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <StatCard label="Patients" value={stats?.total_patients ?? 0} change={null} />
              <StatCard label="Occupied Beds" value={stats?.occupied_beds ?? 0} change={null} />
              <StatCard label="Active Admissions" value={stats?.active_admissions ?? 0} change={null} />
              <StatCard label="Available Beds" value={stats?.available_beds ?? 0} change={null} />
            </div>
          )}
          <section className="mb-6">
            <div className="bg-white dark:bg-slate-800 rounded-md border-2 border-slate-900 dark:border-slate-100 p-5 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0]">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Admissions Over Time</h3>
              {chartData.length === 0 ? (
                <div className="h-[240px] flex flex-col items-center justify-center text-center gap-2">
                  <Activity size={28} className="text-slate-300 dark:text-slate-600" />
                  <p className="text-sm text-slate-400 dark:text-slate-500">No admissions data yet.</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="admission_date" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }} />
                    <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2} fill="url(#colorVal)" activeDot={{ r: 5, strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </section>
          <section>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Recent Admissions</h3>
            {loading ? (
              <LoadingSkeleton rows={5} height="h-12" />
            ) : recent.length === 0 ? (
              <p className="text-slate-500 dark:text-slate-400">No recent admissions.</p>
            ) : (
              <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                {recent.map((adm, idx) => (
                  <li
                    key={adm.admission_id}
                    style={{ animationDelay: `${idx * 25}ms` }}
                    className="animate-fade-in-up py-2 flex justify-between items-center hover:shadow-[5px_5px_0_#0f172a] dark:hover:shadow-[5px_5px_0_#e2e8f0] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-100"
                  >
                    <span className="text-sm font-medium text-slate-900 dark:text-white">Patient #{adm.patient_id}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{new Date(adm.admission_date).toLocaleDateString()}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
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
export default DashboardPage;
