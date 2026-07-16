import React from 'react';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

const PatientTimeline = ({ events }) => (
  <div className="relative pl-6 space-y-6">
    <div className="absolute left-[7px] top-1 bottom-1 w-px bg-slate-200 dark:bg-slate-700" />
    {events.map((event, idx) => (
      <div
        key={event.id}
        style={{ animationDelay: `${idx * 25}ms` }}
        className="animate-fade-in-up relative"
      >
        <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 bg-blue-500 flex items-center justify-center">
          {event.type === 'admission' && <Clock size={14} className="text-white" />}
          {event.type === 'discharge' && <CheckCircle size={14} className="text-white" />}
          {event.type === 'note' && <AlertCircle size={14} className="text-white" />}
        </span>
        <p className="text-sm font-medium text-slate-900 dark:text-white">{event.title}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{event.timestamp}</p>
      </div>
    ))}
  </div>
);
export default PatientTimeline;
