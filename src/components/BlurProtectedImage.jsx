import React, { useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'

export default function BlurProtectedImage({ src, alt, protected: isProtected, password = '', hint = 'Password required' }) {
  const [revealed, setRevealed] = useState(!isProtected)
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  function unlock(e) {
    e.preventDefault()
    if (!password || input === password) {
      setRevealed(true)
      setError('')
    } else {
      setError('Password errata')
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`block w-full object-cover transition duration-300 ${revealed ? 'blur-0' : 'blur-xl brightness-[0.7]'}`}
      />

      {!revealed && (
        <div className="absolute inset-0 grid place-items-center bg-black/30 p-4 backdrop-blur-sm">
          <form
            onSubmit={unlock}
            className="w-full max-w-sm rounded-2xl border bg-white/85 p-4 shadow-lg backdrop-blur dark:bg-slate-900/85"
          >
            <div className="mb-2 flex items-center gap-2 text-sm opacity-80">
              <Lock className="h-4 w-4" /> {hint}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="password"
                onChange={(e) => setInput(e.target.value)}
                className="w-full rounded-xl border bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-400 dark:bg-slate-800/60"
                placeholder="Password"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
                title="Mostra"
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>
            {error && <div className="mt-2 text-xs text-red-600 dark:text-red-400">{error}</div>}
          </form>
        </div>
      )}
    </div>
  )
}
