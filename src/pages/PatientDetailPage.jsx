import React from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import LoadingSkeleton from '../components/LoadingSkeleton';
import PatientTimeline from '../components/PatientTimeline';
import Toast from '../components/Toast';

const PatientDetailPage = ({ dark, setDark, onLogout }) => {
  const { patientId } = useParams();
  const [patient, setPatient] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [slowLoad, setSlowLoad] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  const fetchPatient = async () => {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await API.get(`/patients/${patientId}`);
        setPatient(res.data);
        setLoading(false);
        return;
      } catch (err) {
        setSlowLoad(true);
        if (attempt < 3) await new Promise(r => setTimeout(r, 15000));
      }
    }
    setToast({ msg: 'Failed to load patient.', type: 'error' });
    setLoading(false);
  };

  React.useEffect(() => { fetchPatient(); }, [patientId]);

  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  const mockEvents = patient ? [
    { id: 1, title: 'Admitted', timestamp: '2024-07-01', type: 'admission' },
    { id: 2, title: 'First Checkup', timestamp: '2024-07-03', type: 'note' },
    { id: 3, title: 'Discharged', timestamp: '2024-07-10', type: 'discharge' }
  ] : [];

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar />
      <main className="ml-56 flex-1 p-6 overflow-auto">
        <Header dark={dark} setDark={setDark} onLogout={onLogout} />
        <div className="animate-fade-in-up">
          {loading ? (
            <LoadingSkeleton rows={3} height="h-12" />
          ) : patient ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{patient.name}</h2>
                <Link to={`/patients/${patient.patient_id}/edit`} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-blue-500 text-white font-bold shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] transition-all duration-100">
                  Edit
                </Link>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-md border-2 border-slate-900 dark:border-slate-100 p-4 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0]">
                <p className="text-sm text-slate-700 dark:text-slate-300"><strong>DOB:</strong> {patient.dob}</p>
                <p className="text-sm text-slate-700 dark:text-slate-300"><strong>Gender:</strong> {patient.gender}</p>
                <p className="text-sm text-slate-700 dark:text-slate-300"><strong>Contact:</strong> {patient.contact}</p>
              </div>
              <section>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Timeline</h3>
                <PatientTimeline events={mockEvents} />
              </section>
            </div>
          ) : (
            <p className="text-slate-500 dark:text-slate-400">Patient not found.</p>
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
export default PatientDetailPage;
