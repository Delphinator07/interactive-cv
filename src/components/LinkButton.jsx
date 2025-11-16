import React, { memo } from 'react'

const LinkButton = memo(({ href, children, Icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer noopener"
    className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10 transition hover:-translate-y-0.5 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
  >
    {Icon ? <Icon className="h-4 w-4" aria-hidden /> : null}
    {children}
  </a>
))
export default LinkButton
