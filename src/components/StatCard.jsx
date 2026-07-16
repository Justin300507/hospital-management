import React from 'react';
import { Stethoscope } from 'lucide-react';

const StatCard = ({ label, value, change }) => (
  <div className="bg-white dark:bg-slate-900 rounded-md border-2 border-slate-900 dark:border-slate-100 p-5 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[5px_5px_0_#0f172a] dark:hover:shadow-[5px_5px_0_#e2e8f0] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-100">
    <div className="flex items-center justify-between mb-3">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
      <div className="bg-blue-500 text-white p-2 rounded-md">
        <Stethoscope size={18} />
      </div>
    </div>
    <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{value}</p>
    {change && <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">{change}</p>}
  </div>
);
export default StatCard;
