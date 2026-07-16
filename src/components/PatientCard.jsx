import React from 'react';
import { Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const PatientCard = ({ patient, index }) => (
  <NavLink
    to={`/patients/${patient.patient_id}`}
    className="block"
  >
    <div
      style={{ animationDelay: `${index * 25}ms` }}
      className="animate-fade-in-up bg-white dark:bg-slate-900 rounded-md border-2 border-slate-900 dark:border-slate-100 p-4 flex items-center justify-between hover:shadow-[5px_5px_0_#0f172a] dark:hover:shadow-[5px_5px_0_#e2e8f0] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-100"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-md flex items-center justify-center bg-blue-500 text-white">
          <Users size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{patient.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">DOB: {patient.dob}</p>
        </div>
      </div>
    </div>
  </NavLink>
);
export default PatientCard;
