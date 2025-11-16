// src/components/ProtectedImage.jsx
import React, { useState } from 'react'
import { Lock, Eye, EyeOff } from 'lucide-react'

export default function ProtectedImage({
  src,
  alt = '',
  protectedImage = false,
  imagePassword = '',
  passwordHint = '',
  className = '',
}) {
  const [unlocked, setUnlocked] = useState(!protectedImage)
  const [showPw, setShowPw] = useState(false)
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function unlock(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      if (pw.trim() === imagePassword) {
        setUnlocked(true)
        setError('')
      } else {
        setError('Password errata.')
      }
      setLoading(false)
    }, 700)
  }

  return (
  <div className={`relative overflow-hidden rounded-2xl border ${className}`} role="region" aria-label="Immagine protetta">
      {/* Immagine */}
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover transition ${unlocked ? '' : 'blur-md scale-[1.01] opacity-80'}`}
        loading="lazy"
      />

      {/* Overlay di blocco */}
      {!unlocked && (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-b from-white/70 to-white/40 dark:from-slate-950/70 dark:to-slate-900/50 backdrop-blur-sm p-4">
          <form
            onSubmit={unlock}
            className="w-full max-w-xs rounded-xl border bg-white/80 p-4 shadow-md backdrop-blur dark:border-slate-700 dark:bg-slate-900/80"
            aria-label="Modulo sblocco immagine protetta"
          >
            <div className="mb-2 flex items-center gap-2 text-sm font-medium">
              <Lock className="h-4 w-4 text-sky-700 dark:text-sky-300" />
              Contenuto protetto
            </div>

            <label className="text-xs opacity-70" htmlFor="protected-image-password">Inserisci password per visualizzare</label>
            <div className="mt-1 flex items-stretch overflow-hidden rounded-lg border dark:border-slate-700 focus-within:ring-2 focus-within:ring-sky-400">
              <input
                id="protected-image-password"
                type={showPw ? 'text' : 'password'}
                className="flex-1 bg-transparent px-3 py-2 text-sm outline-none"
                value={pw}
                onChange={e => setPw(e.target.value)}
                placeholder="Password"
                aria-required="true"
                aria-label="Password"
                autoComplete="off"
              />
              <button
                type="button"
                className="px-3 text-lg hover:bg-black/5 dark:hover:bg-white/10 focus:outline-sky-400"
                onClick={() => setShowPw(s => !s)}
                aria-label={showPw ? 'Nascondi password' : 'Mostra password'}
                tabIndex={0}
              >
                {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>

            {passwordHint && <div className="mt-2 text-[11px] opacity-70 italic">{passwordHint}</div>}
            {error && <div className="mt-2 text-[11px] text-red-600 dark:text-red-400" role="alert">{error}</div>}
            <div className="mt-2 text-[11px] text-sky-900 dark:text-sky-200 font-semibold flex items-center gap-1">
              Utente privilegiato <span role="img" aria-label="professionale">👔</span>
            </div>

            <button
              type="submit"
              className="mt-3 w-full rounded-lg border bg-black px-3 py-2 text-xs font-medium text-white hover:opacity-90 dark:bg-white dark:text-black focus:outline-sky-400 flex items-center justify-center gap-2"
              disabled={loading}
              aria-busy={loading}
            >
              {loading && (
                <svg className="animate-spin h-4 w-4 mr-1 text-sky-600" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
              )}
              Sblocca
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
