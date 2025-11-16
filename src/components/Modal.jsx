import React, { useEffect } from 'react';

export default function Modal({ open, onClose, children, title }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl border bg-white/90 dark:bg-slate-900/90 backdrop-blur p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-md border px-2 py-1 text-xs hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Close dialog"
          >
            Close
          </button>
        </div>
        <div className="prose dark:prose-invert max-w-none">{children}</div>
      </div>
    </div>
  );
}
