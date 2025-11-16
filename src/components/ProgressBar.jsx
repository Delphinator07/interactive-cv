import React, { memo } from 'react'

const clamp = (v) => Math.max(0, Math.min(100, v ?? 0))

const ProgressBar = memo(({ value, label }) => (
  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={clamp(value)} aria-label={label}>
    <div className="h-2 rounded-full bg-slate-900 dark:bg-white" style={{ width: `${clamp(value)}%` }} />
  </div>
))
export default ProgressBar
