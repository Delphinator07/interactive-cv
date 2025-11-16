import React, { memo } from 'react'

const Card = memo(({ children, className = '', as: As = 'div' }) => (
  <As className={`cv-card no-break rounded-2xl border p-5 bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm shadow-sm hover:shadow-md transition ${className}`}>
    {children}
  </As>
))
export default Card
