import React from 'react';
import { Sun, Moon, LogOut } from 'lucide-react';

const Header = ({ dark, setDark, onLogout }) => (
  <header className="flex justify-between items-center py-4 px-6 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
    <div className="flex items-center gap-4">
      <button
        aria-label="Toggle dark mode"
        onClick={() => setDark(d => !d)}
        className="p-2 rounded-md border-2 border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-800 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        {dark ? <Sun size={18} className="text-slate-900" /> : <Moon size={18} className="text-slate-900" />}
      </button>
      <button
        aria-label="Log out"
        onClick={onLogout}
        className="p-2 rounded-md border-2 border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-800 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        <LogOut size={18} className="text-slate-900" />
      </button>
    </div>
  </header>
);
export default Header;
