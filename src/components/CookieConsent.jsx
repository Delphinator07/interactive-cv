// src/components/CookieConsent.jsx
import React, { useEffect, useState } from 'react'
import { initAnalytics } from '../firebase.js'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [accepted, setAccepted] = useState(() => {
    try { return localStorage.getItem('analytics_consent') === 'true' } catch { return false }
  })

  useEffect(() => {
    if (accepted) {
      // initialize analytics after consent
      try { initAnalytics() } catch {}
      setVisible(false)
    } else {
      // show banner if no explicit decision
      try {
        const seen = localStorage.getItem('analytics_consent')
        if (seen === null) setVisible(true)
      } catch { setVisible(true) }
    }
  }, [accepted])

  if (!visible) return null

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-lg border bg-white/95 p-4 shadow-md dark:bg-slate-900/90">
      <div className="flex items-start justify-between gap-4">
        <div className="text-sm">
          Questo sito usa analytics per migliorare l'esperienza. Accetti la raccolta anonima di dati?
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              try { localStorage.setItem('analytics_consent', 'false') } catch {}
              setVisible(false)
            }}
            className="rounded-lg border px-3 py-1 text-sm"
          >Rifiuta</button>
          <button
            onClick={() => {
              try { localStorage.setItem('analytics_consent', 'true') } catch {}
              setAccepted(true)
            }}
            className="rounded-lg border bg-black px-3 py-1 text-sm text-white"
          >Accetta</button>
        </div>
      </div>
    </div>
  )
}
