import React from 'react';

const Toast = ({ toast }) => {
  if (!toast) return null;
  const toastColorClass = toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';
  return (
    <div className={`animate-scale-in fixed bottom-4 right-4 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white z-50 ${toastColorClass}`}>
      {toast.msg}
    </div>
  );
};
export default Toast;
