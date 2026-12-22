import React from 'react';

export default function Toast({ message }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-1/2 z-[200] -translate-x-1/2 rounded-full border border-teal-400 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 shadow-xl transition-all duration-200 dark:bg-slatecard dark:text-slate-100 ${
        message
          ? 'translate-y-0 opacity-100'
          : 'translate-y-4 opacity-0'
      }`}
    >
      {message}
    </div>
  );
}
