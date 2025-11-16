import React, { memo } from 'react'

const Badge = memo(({ children, className = '' }) => (
  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide bg-white/60 dark:bg-slate-800/40 backdrop-blur ring-1 ring-black/5 dark:ring-white/10 shadow-sm hover:shadow transition ${className}`}>
    {children}
  </span>
))
export default Badge
