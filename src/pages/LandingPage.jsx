import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Bed, Calendar } from 'lucide-react';

const LandingPage = () => (
  <div className="min-h-screen bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      <div className="animate-float-slow absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-500 to-cyan-500 opacity-20 dark:opacity-10 blur-3xl" />
      <div className="animate-float-slower absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-blue-500 to-cyan-500 opacity-10 dark:opacity-[0.07] blur-3xl" />
    </div>
    <header className="flex justify-between items-center px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
      <span className="font-bold text-xl text-slate-900 dark:text-white">HealthHub</span>
      <Link to="/login" className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:underline">Sign In</Link>
    </header>
    <main className="max-w-4xl mx-auto py-12 space-y-12">
      <section className="text-center space-y-4 animate-fade-in-up">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Streamline Patient Care & Bed Management</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">All your hospital data in one secure, easy-to-use dashboard.</p>
        <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-bold rounded-md shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] transition-all duration-100">
          Get Started
        </Link>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0ms' }}>
        <div className="bg-white dark:bg-slate-900 rounded-md border-2 border-slate-900 dark:border-slate-100 p-6 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0]">
          <div className="flex items-center gap-3 mb-4">
            <Users size={24} className="text-blue-500" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Patient Records</h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">Maintain detailed histories, diagnoses, and treatment plans.</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-md border-2 border-slate-900 dark:border-slate-100 p-6 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0]">
          <div className="flex items-center gap-3 mb-4">
            <Bed size={24} className="text-blue-500" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Bed Allocation</h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">Track occupancy, assign patients, and free beds instantly.</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-md border-2 border-slate-900 dark:border-slate-100 p-6 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0]">
          <div className="flex items-center gap-3 mb-4">
            <Calendar size={24} className="text-blue-500" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Admission Management</h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-3">Create, update, and discharge admissions with real‑time status.</p>
        </div>
      </section>
      <section className="text-center animate-fade-in-up" style={{ animationDelay: '0ms' }}>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Ready to improve care?</h2>
        <Link to="/register" className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-blue-500 text-white font-bold rounded-md shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] transition-all duration-100">
          Sign Up Free
        </Link>
      </section>
    </main>
  </div>
);
export default LandingPage;
