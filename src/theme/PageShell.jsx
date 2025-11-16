import React from 'react'

export default function PageShell({ children }) {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[var(--bg-from)] to-[var(--bg-to)] text-[var(--ink)] font-sans antialiased">
      {/* decor */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(theme(colors.slate.400)/0.12_1px,transparent_1px)] [background-size:22px_22px]" />
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-64 w-[48rem] -translate-x-1/2 rounded-full blur-3xl [background:radial-gradient(circle_at_center,var(--glow-1),transparent_60%)]" />
      <div aria-hidden className="pointer-events-none absolute bottom-[-6rem] left-8 -z-10 h-64 w-96 rounded-full blur-3xl [background:radial-gradient(circle_at_center,var(--glow-2),transparent_60%)]" />
      {children}
    </div>
  )
}
