// src/components/FloatingMail.jsx
import React, { useEffect, useRef, useState } from 'react'
import { Mail, Copy, Check, X } from 'lucide-react'

export default function FloatingMail({ email = 'fabiomitilini@gmail.com', menuOpen = false }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const panelRef = useRef(null)
  const [isPortraitMobile, setIsPortraitMobile] = useState(false)
  const [fabStyle, setFabStyle] = useState({
    position: 'fixed',
    right: 'calc(1.25rem + env(safe-area-inset-right))',
    bottom: 'calc(1.25rem + env(safe-area-inset-bottom))',
    transform: 'translateY(0)',
    transition: 'transform 0.25s ease, left 0.25s ease, right 0.25s ease'
  })

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const onClickOutside = (e) => {
      if (open && panelRef.current && !panelRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  useEffect(() => {
    // detect small portrait devices and adjust FAB position dynamically
    const portraitQuery = '(orientation: portrait) and (max-width: 639px)'
    const mq = window.matchMedia(portraitQuery)
    const updatePortrait = (ev) => setIsPortraitMobile(ev.matches)
    updatePortrait(mq)
    if (mq.addEventListener) mq.addEventListener('change', updatePortrait)
    else mq.addListener(updatePortrait)

    const computeFab = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const portrait = window.matchMedia(portraitQuery).matches
      // base offsets
      const right = 'calc(1.25rem + env(safe-area-inset-right))'
      const left = 'calc(1.25rem + env(safe-area-inset-left))'
      const bottom = 'calc(1.25rem + env(safe-area-inset-bottom))'

      if (portrait) {
        // center bottom on small portrait screens so it's always visible
        setFabStyle({
          position: 'fixed',
          left: '50%',
          transform: `translateX(-50%) ${menuOpen ? 'translateY(-4rem)' : 'translateY(0)'}`,
          bottom,
          transition: 'transform 0.25s ease, left 0.25s ease'
        })
      } else if (w < 900 && w > h) {
        // small landscape phones: position to left to avoid overlays
        setFabStyle({
          position: 'fixed',
          left,
          transform: `translateY(${menuOpen ? '-4rem' : '0'})`,
          bottom,
          transition: 'transform 0.25s ease, left 0.25s ease'
        })
      } else {
        // desktop / larger screens: standard right-bottom
        setFabStyle({
          position: 'fixed',
          right,
          transform: `translateY(${menuOpen ? '-4rem' : '0'})`,
          bottom,
          transition: 'transform 0.25s ease, right 0.25s ease'
        })
      }
    }

    // initial compute and listeners
    computeFab()
    const onResize = () => computeFab()
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)

    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', updatePortrait)
      else mq.removeListener(updatePortrait)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [menuOpen])

  const mailto = `mailto:${email.replace(/^mailto:/, '')}`

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border bg-white/90 text-slate-900 shadow-md backdrop-blur hover:shadow-lg dark:bg-slate-900/80 dark:text-slate-100 print:hidden"
        style={{ zIndex: 99, ...fabStyle }}
        aria-label="Contact via email"
        title="Contact via email"
      >
        <Mail className="h-5 w-5" />
      </button>

      {/* Overlay + Panel */}
      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm print:hidden"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          {/* Panel: switch to bottom-sheet on small portrait devices */}
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Email quick actions"
            className={
              isPortraitMobile
                ? 'rounded-t-2xl border bg-white/95 p-4 shadow-xl dark:bg-slate-900/90 mx-auto'
                : 'rounded-2xl border bg-white/95 p-4 shadow-xl dark:bg-slate-900/90 max-w-xs w-[calc(100%-2.5rem)] sm:w-72'
            }
            style={
              isPortraitMobile
                ? {
                    position: 'fixed',
                    left: 'env(safe-area-inset-left)',
                    right: 'env(safe-area-inset-right)',
                    bottom: 0,
                    borderTopLeftRadius: '1rem',
                    borderTopRightRadius: '1rem',
                  }
                : {
                    position: 'fixed',
                    right: 'calc(1.25rem + env(safe-area-inset-right))',
                    bottom: 'calc(1.25rem + env(safe-area-inset-bottom))',
                  }
            }
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs uppercase tracking-wide opacity-60">Write me at</div>
                <div className="mt-1 break-all font-medium">{email.replace(/^mailto:/, '')}</div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-md p-1 hover:bg-black/5 dark:hover:bg-white/10"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 grid gap-2">
              <a
                href={mailto}
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
              >
                <Mail className="h-4 w-4" /> Apri email
              </a>

              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(email.replace(/^mailto:/, ''))
                    setCopied(true)
                    setTimeout(() => setCopied(false), 1200)
                  } catch {}
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copiato!' : 'Copia email'}
              </button>

              {/* QR per mobile */}
              <div className="mt-2 rounded-xl border p-2 text-center">
                <div className="mb-1 text-xs opacity-70">Scansiona su mobile</div>
                <img
                  className="mx-auto h-28 w-28 rounded-md border"
                  alt="QR mailto"
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(mailto)}`}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
