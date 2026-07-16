import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Circle, Bed, Calendar } from 'lucide-react';

const navClass = ({ isActive }) =>
  isActive
    ? 'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium bg-blue-500 text-white shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] border-2 border-blue-500 transition-all duration-100'
    : 'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-100';

const Sidebar = () => (
  <aside className="w-56 bg-gradient-to-b from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 border-r-2 border-slate-900 dark:border-slate-100 flex flex-col h-full fixed">
    <div className="flex items-center gap-2 px-4 py-4">
      <div className="w-8 h-8 rounded-md bg-blue-500 flex items-center justify-center shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0]">
        <span className="text-white font-bold text-lg">H</span>
      </div>
      <span className="font-bold text-lg text-slate-900 dark:text-white">HealthHub</span>
    </div>
    <nav className="flex-1 space-y-1 mt-4">
      <NavLink to="/dashboard" className={navClass}>
        <LayoutDashboard size={16} /> Dashboard
      </NavLink>
      <NavLink to="/patients" className={navClass}>
        <Users size={16} /> Patients
      </NavLink>
      <NavLink to="/beds" className={navClass}>
        <Bed size={16} /> Beds
      </NavLink>
      <NavLink to="/admissions" className={navClass}>
        <Calendar size={16} /> Admissions
      </NavLink>
    </nav>
  </aside>
);
export default Sidebar;
